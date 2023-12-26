import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import { useQuery } from '@tanstack/react-query';
import { GridColDef } from '@mui/x-data-grid';
import DataTable from '@/components/common/DataTable';
import Export from '@/components/common/Export';
import { YearUsecaseContext } from '@/context/YearUsecaseContext';
import { useContext } from 'react';
import { IReport } from '@/models/IReport';
import SummaryInfo from '@/components/common/SummaryInfo';
import { formatDate } from '@/utils/dateUtil';
import { reportService } from '@/services/reportService';
import { IReportErrorLog } from '@/models/IReportErrorLog';

export default function ReportErrorLog({
    report,
    open,
    onClose
}: {
    report: IReport;
    open: boolean;
    onClose: () => void;
}) {
    const context = useContext(YearUsecaseContext);
    const id = report.reportId;
    const headers: GridColDef[] = [
        {
            field: 'tabName',
            headerName: 'Tab Name',
            flex: 0.35
        },
        { field: 'rowNumber', headerName: 'Row #', flex: 0.25 },
        {
            field: 'value',
            headerName: 'Incorrect Value',
            flex: 0.25
        },
        { field: 'explanation', headerName: 'Explanation', flex: 1 }
    ];
    const summaryInfo = [
        ['Year:', context.year.toString()],
        ['Use Case:', context.usecase.displayName],
        ['Report Name:', report.reportName],
        ['File Name:', report.attachmentName],
        ['Loaded:', formatDate(report.loadedDate + '')]
    ];
    const { isLoading, data } = useQuery({
        queryKey: ['reportErrors', id],
        queryFn: () => reportService().getErrorLogs(id)
    });
    const reportErrorLogs: IReportErrorLog[] = data ? (data as IReportErrorLog[]) : [];
    return (
        <>
            <Dialog
                open={open}
                onClose={onClose}
                scroll="paper"
                aria-labelledby="alert-dialog-title"
                maxWidth="lg"
                fullWidth
            >
                <DialogTitle id="alert-dialog-title">Report Load Errors</DialogTitle>
                <DialogContent>
                    <SummaryInfo data={summaryInfo} />
                    <br />
                    <br />
                    <DataTable
                        columns={headers}
                        rows={reportErrorLogs}
                        rowIdColumn="logId"
                        loading={isLoading}
                    />
                </DialogContent>
                <DialogActions>
                    <Export
                        summaryInfo={summaryInfo}
                        data={reportErrorLogs}
                        exportFilename="Report Error Logs"
                    />
                    <Button onClick={onClose}>Close</Button>
                </DialogActions>
            </Dialog>
        </>
    );
}
