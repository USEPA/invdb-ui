import { YearUsecaseContext } from '@/context/YearUsecaseContext';
import { ISourceFile } from '@/models/ISourceFile';
import { sourceFileService } from '@/services/sourceFileService';
import { useQuery } from '@tanstack/react-query';
import { useContext, useState, useRef } from 'react';
import { GridColDef, GridRenderCellParams, GridValueFormatterParams } from '@mui/x-data-grid';
import DataTable from '@/components/common/DataTable';
import Checkbox from '@mui/material/Checkbox';
import { FileDownload } from '@/components/common/FileDownload';
import { formatDate } from '@/utils/dateUtil';
import Button from '@mui/material/Button';
import DataFileErrorLog from '../ErrorLog';
import { IReport } from '@/models/IReport';
import { reportService } from '@/services/reportService';

const label = { inputProps: { 'aria-label': 'Select Report' } };

export default function ReportDisplay() {
    const context = useContext(YearUsecaseContext);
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
                return formatDate(params.value);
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
                        <Button
                            variant="text"
                            onClick={() => handleViewError(params.row)}
                            style={{ textTransform: 'none' }}
                        >
                            View Errors
                        </Button>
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
                return formatDate(params.value);
            }
        },
        { field: 'attachmentName', headerName: 'File Name', flex: 1 }
    ];

    const handleChange = (reportId: number, event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.checked) {
            selectedReportIds.current.push(reportId);
        } else {
            const index = selectedReportIds.current.findIndex((a) => a === reportId);
            if (index > 0) selectedReportIds.current.splice(index, 1);
        }
    };
    const handleViewError = (report: IReport) => {
        errorLogReport.current = report;
        setErrorDialogOpen(true);
    };
    const { isLoading, data } = useQuery({
        queryKey: ['reports', context.usecase.id, context.year],
        queryFn: () => reportService().getReports(context.usecase.id, context.year)
    });
    if (isLoading) return <>Loading...</>;
    const reports: IReport[] = data ? (data as IReport[]) : [];
    return (
        <>
            <DataTable columns={headers} rows={reports} rowIdColumn="reportId" />
            <FileDownload fileIds={selectedReportIds.current} />
            {/* {isErrorDialogOpen && errorLogReport.current && (
                <DataFileErrorLog
                    sourceFile={errorLogReport.current}
                    open={isErrorDialogOpen}
                    onClose={() => setErrorDialogOpen(false)}
                />
            )} */}
        </>
    );
}
