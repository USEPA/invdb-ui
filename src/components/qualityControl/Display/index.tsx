import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReport } from '@/models/IDimReport';
import { dimService } from '@/services/dimService';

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


const label = { inputProps: { 'aria-label': 'Select DimReport' } };

export default function QcDiffReportDisplay(props) {
    const { usecase, year } = useYearUsecase();
    const [isErrorDialogOpen, setErrorDialogOpen] = useState(false);
    const errorLogDimReport = useRef<IDimReport>();

    console.log('parent props', props);

    const yearsListData=useQuery({
        queryKey: QUERY_KEY.DIM_QC_COMP_REPORT_YEARS(),
        queryFn: () => dimService().getQcReportYears()
    }).data;
    const yearsList: IReportingYear[] = yearsListData ? yearsListData : [];

    const filterItem = {
        field:  'y1',
        operator: '>',
        value: 0.05
     }

    const filter: GridFilterModel= {
        items: []
    };

    const headers: GridColDef[] = [
        {
            field: 'rowTitle',
            headerName: props.selectedReport.reportRowsHeader,
            width: 200        
        },
        {
            field: 'rowSubgroup',
            headerName: props.selectedReport.reportRowsHeader,
            width: 200        
        }
    ];
    yearsList.forEach((reportYear, index) => {
        headers.push({
            field: 'y'+reportYear.yearId.toString(),
            headerName: reportYear.year,
            width: 120,
            type: "number",
            renderCell: RenderNumeric
        });
    });

    console.log('headers',headers);

    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.DIM_QC_COMP_REPORT_DATA(props.selectedReport.reportId),
        queryFn: () => dimService().getQcReportData(props.selectedReport.reportId)
    });
    const reportRows: IDimQCReportRow[] = data ? data : [];
    console.log('reportRows', reportRows);

    reportRows.forEach((reportRow, index) => {
        if(reportRow.emissions){
            reportRow.emissions.forEach(emission => {
                reportRow['y'+emission.reportOutputYearId.toString()]= parseFloat(emission.reportOutputValue).toExponential(4);
            });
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
    }

    function RenderNumeric(props: GridRenderCellParams<any, any>){
        console.log('props', props);
        const {value} = props;
        if(value < 0) {
            return <span style={{color:"red"}}>{value}</span>
        } else {
            return <span>{value}</span>
        }
    }

    return (
        <>
            <h4>Report Title: {props.selectedReport.reportTitle}</h4>
            <DataTable
                columns={headers}
                rows={reportRows}
                rowIdColumn="reportRowId"
                loading={isLoading}
                filter={filter}
                pageSize={100}
            />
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
