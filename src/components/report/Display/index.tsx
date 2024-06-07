import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IReport } from '@/models/IReport';
import { reportService } from '@/services/reportService';

import Checkbox from '@mui/material/Checkbox';
import { GridColDef, GridRenderCellParams, GridValueFormatterParams } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useRef, useState } from 'react';
import ReportDownload from '../Download';
import ReportErrorLog from '../ErrorLog';
import { dateUtil } from '@/utils/dateUtil';
import ReportDelete from '../Delete';

const label = { inputProps: { 'aria-label': 'Select Report' } };

export default function ReportDisplay() {
    const { usecase, year } = useYearUsecase();
    const [isErrorDialogOpen, setErrorDialogOpen] = useState(false);
    const selectedReportIds = useRef<number[]>([]);
    const errorLogReport = useRef<IReport>();
    const headers: GridColDef[] = [
        {
            field: 'key',
            headerName: '',
            width: 7,
            renderCell: (params: GridRenderCellParams) => (
                <>
                    <Checkbox
                        {...label}
                        onChange={(event) => handleChange(params.row.reportId, event)}
                    />
                </>
            )
        },
        {
            field: 'reportName',
            headerName: 'Report Name',
            flex: 1
        },
        {
            field: 'loadedDate',
            headerName: 'Loaded',
            flex: 0.75,
            valueFormatter: (params: GridValueFormatterParams<string>) => {
                if (params.value == null) {
                    return '';
                }
                return dateUtil().formatDate(params.value);
            }
        },
        { field: 'loadedBy', headerName: 'Loaded By', flex: 0.75 },
        {
            field: 'hasError',
            headerName: 'Load Errors',
            flex: 0.4,
            renderCell: (params: GridRenderCellParams<any, boolean>) => (
                <>
                    {params.value && (
                        <BaseButton
                            variant="text"
                            onClick={() => handleViewError(params.row)}
                            style={{ textTransform: 'none' }}
                        >
                            View Errors
                        </BaseButton>
                    )}
                </>
            )
        },
        {
            field: 'processedDate',
            headerName: 'Processed',
            flex: 0.75,
            valueFormatter: (params: GridValueFormatterParams<string>) => {
                if (params.value == null) {
                    return '';
                }
                return dateUtil().formatDate(params.value);
            }
        },
        { field: 'attachmentName', headerName: 'File Name', flex: 1 }
    ];
    const handleChange = (reportId: number, event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.checked) {
            selectedReportIds.current.push(reportId);
        } else {
            const index = selectedReportIds.current.findIndex((a) => a === reportId);
            if (index >= 0) selectedReportIds.current.splice(index, 1);
        }
    };
    const handleViewError = (report: IReport) => {
        errorLogReport.current = report;
        setErrorDialogOpen(true);
    };
    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.REPORTS(usecase.id, year),
        queryFn: () => reportService().getReports(usecase.id, year)
    });
    if (isLoading) return <>Loading...</>;
    const reports: IReport[] = data ? (data as IReport[]) : [];
    return (
        <>
            <DataTable
                key={reports.length}
                columns={headers}
                rows={reports}
                rowIdColumn="reportId"
            />
            {reports.length > 0 && (
                <div
                    style={{
                        padding: '10px'
                    }}
                >
                    <ReportDelete ids={selectedReportIds.current} />
                    <ReportDownload ids={selectedReportIds.current} />
                </div>
            )}
            {isErrorDialogOpen && errorLogReport.current && (
                <ReportErrorLog
                    report={errorLogReport.current}
                    open={isErrorDialogOpen}
                    onClose={() => setErrorDialogOpen(false)}
                />
            )}
        </>
    );
}
