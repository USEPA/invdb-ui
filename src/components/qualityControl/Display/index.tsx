import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReport } from '@/models/IDimReport';
import { dimService } from '@/services/dimService';

import Checkbox from '@mui/material/Checkbox';
import { GridColDef, GridRenderCellParams, GridValueFormatterParams, GridFilterModel } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useRef, useState } from 'react';
import OnlineReportDownload from '../Download';
import OnlineReportErrorLog from '../ErrorLog';
import { dateUtil } from '@/utils/dateUtil';
import { IReportingYear } from '@/models/IReportingYear';
import { IOnlineReportOutput } from '@/models/IOnlineReportOutput';
import { IDimReportRow } from '@/models/IDimReportRow';


const label = { inputProps: { 'aria-label': 'Select DimReport' } };

export default function QcDiffReportDisplay(props) {
    const { usecase, year } = useYearUsecase();
    const [isErrorDialogOpen, setErrorDialogOpen] = useState(false);
    const errorLogDimReport = useRef<IDimReport>();

    const yearsListData=useQuery({
        queryKey: QUERY_KEY.DIM_QC_COMP_REPORT_YEARS(),
        queryFn: () => dimService().getQcReportYears()
    }).data;
    const yearsList: IReportingYear[] = yearsListData ? yearsListData : [];

    const filter: GridFilterModel= {
        items: [
        {
            field:  'y1',
            operator: '>',
            value: 0.01
         }
    ]};



    const headers: GridColDef[] = [
        {
            field: 'rowTitle',
            headerName: props.selectedReport.reportRowsHeader,
            width: 200
        }
    ];
    yearsList.forEach((reportYear, index) => {
        headers.push({
            field: 'y'+reportYear.yearId.toString(),
            headerName: reportYear.year,
            width: 120,
            type: "number"
        });
    });

    console.log(headers)

    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.DIM_QC_COMP_REPORT_DATA(props.selectedReport.reportId),
        queryFn: () => dimService().getQcReportData(props.selectedReport.reportId)
    });
    const reportRows: IDimReportRow[] = data ? data : [];
    reportRows.forEach((reportRow, index) => {
        if(reportRow.emissions){
            reportRow.emissions.forEach(emission => {
                reportRow['y'+emission.reportOutputYearId.toString()]= parseFloat(emission.reportOutputValue);
            });
        }
    });
    // console.log(reportRows);

    const handleViewError = (DimReport: IDimReport) => {
        errorLogDimReport.current = DimReport;
        setErrorDialogOpen(true);
    };

    return (
        <>
            <h4>Report Title: {props.selectedReport.reportTitle}</h4>
            <DataTable
                columns={headers}
                rows={reportRows}
                rowIdColumn="reportRowId"
                loading={isLoading}
                filter={filter}
                pageSize={10}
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
