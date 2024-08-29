import DataTable from '@/components/base/DataTable';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReport } from '@/models/IDimReport';
import { IDimReportRow } from '@/models/IDimReportRow';
import { IReportingYear } from '@/models/IReportingYear';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { onlineReportService } from '@/services/onlineReportService';
import { useEffect } from 'react';

const label = { inputProps: { 'aria-label': 'Select DimReport' } };

export default function OnlineReportDisplay({ selectedReport }: { selectedReport: IDimReport }) {
    const { usecase, year } = useYearUsecase();
    const queryClient = useQueryClient();


    const yearsListData = useQuery({
        queryKey: QUERY_KEY.ONLINE_REPORT_YEARS(year),
        queryFn: () => onlineReportService().getYears(year)
    }).data;
    const yearsList: IReportingYear[] = yearsListData ? yearsListData : [];

    const headers: GridColDef[] = [
        {
            field: 'rowTitle',
            headerName: selectedReport.reportRowsHeader,
            width: 404,
            // resizable: true, //requires pro version
            sortable: false,
            hideSortIcons: true,
            hideable: false,
            renderCell: RenderRowTitle
        }
    ];
    yearsList.forEach((reportYear, index) => {
        headers.push({
            field: 'y' + reportYear.year,
            headerName: reportYear.year,
            width: 66,
            sortable: false,
            disableColumnMenu: true,
            hideable: !((((Number.parseInt(reportYear.year)-1990) %15 ) == 0 ) ||
                         ((Number.parseInt(reportYear.year) > (year-7)))),
            renderCell: RenderCellData
        });
    });

    function RenderRowTitle(props: GridRenderCellParams<any, String>) {
        const { value, row } = props;
        if (!row.rowGroup || row.rowTitle === row.rowGroup) {
            return (
                <span title={row.rowTitle} style={{ fontSize: '15px' }}>
                    <strong>{value}</strong>
                </span>
            );
        } else {
            if (row.rowSubgroup.length > 0) {
                if (row.rowSubgroup === row.rowTitle) {
                    return (
                        <span title={row.rowTitle} style={{ fontSize: '13px' }}>
                            <b>
                                <i>&nbsp;&nbsp;&nbsp;{value}</i>
                            </b>
                        </span>
                    );
                } else {
                    return (
                        <span title={row.rowTitle} style={{ fontSize: '12px' }}>
                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{value}
                        </span>
                    );
                }
            } else {
                return (
                    <span title={row.rowTitle} style={{ fontSize: '13px' }}>
                        &nbsp;&nbsp;&nbsp;{value}
                    </span>
                );
            }
        }
    }

    function RenderCellData(props: GridRenderCellParams<any, String>) {
        const { value, row } = props;
        let stringValue = value?.toString();
        // console.log(row);
        // let rawValue = row.emissionsMap.get('');
        if (!row.rowGroup || row.rowTitle === row.rowGroup) {
            if (stringValue && stringValue?.includes('+')) {
                return (
                    <span title={stringValue.substring(1, stringValue.length)}>
                        <strong>+</strong>
                    </span>
                );
            } else {
                return (
                    <span title={stringValue}>
                        <strong>{stringValue}</strong>
                    </span>
                );
            }
        } else if (row.rowSubgroup.length > 0) {
            if (row.rowSubgroup === row.rowTitle) {
                if (stringValue && stringValue?.includes('+')) {
                    return (
                        <span title={stringValue.substring(1, stringValue.length)}>
                            <strong>
                                <i>+</i>
                            </strong>
                        </span>
                    );
                } else {
                    return (
                        <span title={stringValue}>
                            <strong>
                                <i>{stringValue}</i>
                            </strong>
                        </span>
                    );
                }
            } else {
                if (stringValue && stringValue?.includes('+')) {
                    return <span title={stringValue.substring(1, stringValue.length)}>+</span>;
                } else {
                    return <span title={stringValue}>{stringValue}</span>;
                }
            }
        } else {
            if (stringValue && stringValue?.includes('+')) {
                return <span title={stringValue.substring(1, stringValue.length)}>+</span>;
            } else {
                return <span title={stringValue}>{stringValue}</span>;
            }
        }
    }
    
    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.ONLINE_REPORT_DATA(selectedReport.reportId),
        queryFn: () => onlineReportService().getData(selectedReport.reportId)
    });
    var reportRows: IDimReportRow[] = data ? data : [];
    reportRows.forEach((reportRow, index) => {
        if (reportRow.emissionsMap) {
            for (var key in reportRow.emissionsMap) {
                let cellValue;
                let value = reportRow.emissionsMap[key];

                if (!value || value == 0) {
                    cellValue = '-';
                } else {
                    if (Math.abs(Math.round(value * 100)) <= 5) {
                        cellValue = '+' + value;
                    } else {
                        cellValue = Math.round(value * 10) / 10;
                    }

                    if (cellValue < 0) {
                        cellValue = '(' + Math.abs(cellValue) + ')';
                    }
                }
                reportRow['y' + key] = cellValue;
            }
        }
    });

    const refreshReportData = useMutation({
        mutationFn: async () => {
            const resp = await onlineReportService().getData(selectedReport.reportId);
            return resp;
        },
        onError: (error) => {
            console.log(error);
        },
        onSettled: () => {
            queryClient.invalidateQueries({
                queryKey: QUERY_KEY.ONLINE_REPORT_DATA(selectedReport.reportId)
            });
        }
    });
    useEffect(() => {
        refreshReportData.mutate();
        reportRows = refreshReportData.data;
    }, [
        selectedReport.refreshStatus
    ]);

    return (
        <>
            <h4 style={{ margin: '5px' }}>Report Title: {selectedReport.reportTitle}</h4>
            <DataTable
                columns={headers}
                rows={reportRows}
                rowIdColumn="reportRowId"
                loading={isLoading}
                customStyle={{ maxHeight: '700px', overflowY: 'auto' }}
            />
        </>
    );
}
