import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReport } from '@/models/IDimReport';
import { qcReportService } from '@/services/qcReportService';

import Checkbox from '@mui/material/Checkbox';
import { GridColDef, GridRenderCellParams, GridFilterModel } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useRef, useState } from 'react';
import OnlineReportDownload from '../Download';
import OnlineReportErrorLog from '../ErrorLog';
import { dateUtil } from '@/utils/dateUtil';
import { IReportingYear } from '@/models/IReportingYear';
import { IOnlineReportOutput } from '@/models/IOnlineReportOutput';
import { IDimQCReportRow } from '@/models/IDimQCReportRow';
import { Grid, Paper } from '@mui/material';
import QcFilter from '@/components/qualityControl/Filter';


const label = { inputProps: { 'aria-label': 'Select DimReport' } };

export default function QcDiffReportDisplay(props) {
    const { usecase, year } = useYearUsecase();
    const [isErrorDialogOpen, setErrorDialogOpen] = useState(false);
    const errorLogDimReport = useRef<IDimReport>();
    const filterValue = props.filterValue;

    console.log('year', year);

    const yearsListData=useQuery({
        queryKey: QUERY_KEY.DIM_QC_COMP_REPORT_YEARS(),
        queryFn: () => qcReportService().getQcReportYears()
    }).data;
    const yearsList: IReportingYear[] = yearsListData ? yearsListData : [];

    const headers: GridColDef[] = [
        {
            field: 'rowTitle',
            headerName: props.selectedReport.reportRowsHeader,
            width: 200,
            hideSortIcons: true,
            sortable: false,
            hideable: false       
        }
    ];
    yearsList.forEach((reportYear, index) => {
        if(reportYear.year <= (year-2).toFixed()){
            headers.push({
                field: 'y'+reportYear.yearId.toString(),
                headerName: reportYear.year,
                width: 120,
                sortable: false,
                disableColumnMenu: true,
                hideable: (((Number.parseInt(reportYear.year)-1990)%15)!=0) && reportYear.year!=(year-2).toFixed(),
                type: "number",
                renderCell: RenderCellData
            });
        }
    });

    console.log('headers', headers);

    let displayRows: IDimQCReportRow[] = [];

    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.DIM_QC_COMP_REPORT_DATA(props.selectedReport.reportId),
        queryFn: () => qcReportService().getQcReportData(props.selectedReport.reportId)
    });
    const reportRows: IDimQCReportRow[] = data ? data : [];
   
    reportRows.forEach((reportRow, index) => {
        let addRow = true;
        if(reportRow.emissions){
            for (let i = 0; i < reportRow.emissions.length; i++ ){
                if (reportRow.emissions[i].reportOutputValue >= filterValue){
                    reportRow['y'+reportRow.emissions[i].reportOutputYearId.toString()]= reportRow.emissions[i].reportOutputValue.toExponential(4);
                } else {
                    addRow = false;
                    break;
                }
            }
            if(addRow){
                displayRows.push(reportRow);
            }
        }
    });

    const handleViewError = (DimReport: IDimReport) => {
        errorLogDimReport.current = DimReport;
        setErrorDialogOpen(true);
    };

    function RenderRowTitle(props: GridRenderCellParams<any,String>) {
        const {value, row} = props;
        let format = '';

        if(row.rowTitle === row.rowGroup){
            return <span style={{fontSize:"16px"}}><strong>{value}</strong></span>;
        } else {
            if(row.rowSubgroup.length > 0 ) {
                if(row.rowSubgroup === row.rowTitle) {
                    return <span style={{fontSize:"14px"}}>&nbsp;&nbsp;&nbsp;{value}</span>;
                } else {
                    return <span style={{fontSize:"12px"}}><i>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{value}</i></span>;
                }
            } else {
                return <span style={{fontSize:"14px"}}>&nbsp;&nbsp;&nbsp;{value}</span>;
            }
        }
    };

    function RenderCellData(props: GridRenderCellParams<any, any>){
        const {value} = props;
        if(value < 0) {
            return <span style={{color:"red"}}>{value}</span>
        } else {
            return <span>{value}</span>
        }
    };

    

    const filterDataTable = (rowValues) => {
        return (
            <DataTable
                columns={headers}
                rows={rowValues}
                rowIdColumn="reportRowId"
                loading={isLoading}
                customStyle={{ maxHeight: '700px', overflowY: 'auto'}}
            />
        )
    }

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
            {isErrorDialogOpen && errorLogDimReport.current && (
                <OnlineReportErrorLog
                    report={errorLogDimReport.current}
                    open={isErrorDialogOpen}
                    onClose={() => setErrorDialogOpen(false)}
                />
            )}
        </>
    ); 
    
    
}
