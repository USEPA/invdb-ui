import DataTable from '@/components/base/DataTable';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimQCReportRow } from '@/models/IDimQCReportRow';
import { IReportingYear } from '@/models/IReportingYear';
import { onlineReportService } from '@/services/onlineReportService';
import { qcReportService } from '@/services/qcReportService';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';

export default function QcDiffReportDisplay(props) {
    const { usecase, year } = useYearUsecase();
    const filterValue = props.filterValue;
    const queryClient = useQueryClient();

    const yearsListData=useQuery({
        queryKey: QUERY_KEY.ONLINE_REPORT_YEARS(year),
        queryFn: () => onlineReportService().getYears(year)
    }).data;
    const yearsList: IReportingYear[] = yearsListData ? yearsListData : [];

    const headers: GridColDef[] = [
        {
            field: 'rowTitle',
            headerName: props.selectedReport.reportRowsHeader,
            width: 404,
            // resizable: true, //requires pro version
            sortable: false,
            hideSortIcons: true,
            hideable: false,
            renderCell: RenderRowTitle
        }
    ];

    yearsList.forEach((reportYear, index) => {
        if(reportYear.year <= (year-2).toFixed()){
            headers.push({
                field: 'y'+reportYear.year.toString(),
                headerName: reportYear.year,
                width: 120,
                sortable: false,
                disableColumnMenu: true,
                hideable: !((((Number.parseInt(reportYear.year)-1990) %15 ) == 0 ) || ((Number.parseInt(reportYear.year) > (year-7)))),
                type: 'number',
                renderCell: RenderCellData
            });
        }
    });

    let displayRows: IDimQCReportRow[] = [];

    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.QC_COMP_REPORT_DATA(props.selectedReport.reportId),
        queryFn: () => qcReportService().getQcReportData(props.selectedReport.reportId)
    });
    const reportRows: IDimQCReportRow[] = data ? data : [];
    reportRows.forEach((reportRow, index) => {
        let addRow = false;
        if(reportRow.emissionsMap){
            for (var key in reportRow.emissionsMap) {
                reportRow['y'+key] = reportRow.emissionsMap[key].toExponential(4);
                if (reportRow['y'+key] && (Number.parseFloat(reportRow['y'+key]) >= Number.parseFloat(filterValue))){
                    addRow=true;
                } 
            }
            if(addRow || reportRow.rowGroup===reportRow.rowTitle){
                displayRows.push(reportRow);
            }
        }
    });


    function RenderRowTitle(props: GridRenderCellParams<any, String>) {
        const { value, row } = props;
        if (row.rowTitle === row.rowGroup) {
            return (
                <span title={row.rowTitle} style={{ fontSize: '15px' }}>
                    <strong>{value}</strong>
                </span>
            );
        } else {
            return (
                <span title={row.rowTitle} style={{ fontSize: '12px' }}>
                    &nbsp;&nbsp;&nbsp;{value}
                </span>
            );
        }
        
    }

    function RenderCellData(props: GridRenderCellParams<any, any>){
        const {value, row} = props;
        if (row.rowTitle === row.rowGroup){
            return (
                ''
            );
        } else {
            if(value < 0) {
                return <span style={{color:"red"}}>{value}</span>
            } else {
                if (filterValue > 0 && Number.parseFloat(value) >= Number.parseFloat(filterValue)){
                    return (
                        <span title={Number.parseFloat(value).toString()} style={{ fontSize: '12px', background: 'aqua' }}>
                            <b>{value}</b>
                        </span>
                    );
                } else {
                    return (
                        <span title={Number.parseFloat(value).toString()} style={{ fontSize: '12px' }}>
                            {value}
                        </span>
                    );
                }
            }
        }
    };

    const filterDataTable = (rowValues) => {
        return (
            <DataTable
                columns={headers}
                rows={rowValues}
                rowIdColumn="reportRowId"
                loading={isLoading}
                customStyle={{ maxHeight: '700px', overflowY: 'auto' }}
            />
        )
    }

    const refreshReportData = useMutation({
        mutationFn: async () => {
            const resp = await onlineReportService().getData(props.selectedReport.reportId);
            return resp;
        },
        onError: (error) => {
            console.log(error);
        },
        onSettled: () => {
            queryClient.invalidateQueries({
                queryKey: QUERY_KEY.ONLINE_REPORT_DATA(props.selectedReport.reportId)
            });
        }
    });
    useEffect(() => {
        refreshReportData.mutate();
        displayRows = refreshReportData.data;
    }, [
        props.selectedReport.refreshStatus
    ]);

    return (
        <>
            <h4>Report Title: {props.selectedReport.reportTitle}</h4>
            {filterDataTable(displayRows)}
            {reportRows.length > 0 && (
                <div
                    style={{
                        padding: '10px'
                    }}
                >
                </div>
            )}
        </>
    ); 
}
