import DataTable from '@/components/base/DataTable';
import { QUERY_KEY } from '@/constants/QueryKey';
import { IDimReport } from '@/models/IDimReport';
import { IDimReportRow } from '@/models/IDimReportRow';
import { IReportingYear } from '@/models/IReportingYear';
import { onlineReportService } from '@/services/onlineReportService';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';

export default function EmissionsMMTYr({
    selectedReport,
    yearsList,
    year
}: {
    selectedReport: IDimReport;
    yearsList: IReportingYear[];
    year: number;
}) {
    const queryClient = useQueryClient();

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
    yearsList.forEach((reportYear) => {
        headers.push({
            field: reportYear.year + '',
            headerName: reportYear.year + '',
            width: 66,
            sortable: false,
            disableColumnMenu: true,
            hideable: !((reportYear.year - 1990) % 15 == 0 || reportYear.year > year - 7),
            renderCell: RenderCellData
        });
    });

    function RenderRowTitle(props: GridRenderCellParams<any, string>) {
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

    function RenderCellData(props: GridRenderCellParams<any, string>) {
        const { value, row, field } = props;
        const rawValue = row.emissionsMap[field];
        if (!row.rowGroup || row.rowTitle === row.rowGroup) {
            return (
                <span title={rawValue} style={{ fontSize: '14px' }}>
                    <strong>{value}</strong>
                </span>
            );
        } else if (row.rowSubgroup.length > 0) {
            if (row.rowSubgroup === row.rowTitle) {
                return (
                    <span title={rawValue} style={{ fontSize: '13px' }}>
                        <strong>
                            <i>{value}</i>
                        </strong>
                    </span>
                );
            } else {
                return (
                    <span title={rawValue} style={{ fontSize: '13px' }}>
                        {value}
                    </span>
                );
            }
        } else {
            return (
                <span title={rawValue} style={{ fontSize: '13px' }}>
                    {value}
                </span>
            );
        }
    }

    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.ONLINE_REPORT_DATA(selectedReport.reportId),
        queryFn: () => onlineReportService().getData(selectedReport.reportId)
    });
    let reportRows: IDimReportRow[] = data ? data : [];
    reportRows.forEach((reportRow) => {
        if (reportRow.emissionsMap) {
            for (const key in reportRow.emissionsMap) {
                let cellValue;
                const value = reportRow.emissionsMap[key];

                if (!value || value == 0) {
                    cellValue = '-';
                } else {
                    if (Math.abs(Math.round(value * 100)) <= 5) {
                        cellValue = '+';
                    } else {
                        cellValue = Math.round(value * 10) / 10;
                    }

                    if (cellValue < 0) {
                        cellValue = '(' + Math.abs(cellValue) + ')';
                    }
                }
                reportRow[key] = cellValue;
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
    }, [selectedReport.refreshStatus]);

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
