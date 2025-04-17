import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import Export from '@/components/common/Export';
import SummaryInfo from '@/components/common/SummaryInfo';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IReport } from '@/models/IReport';
import { IReportErrorLog } from '@/models/IReportErrorLog';
import { reportService } from '@/services/reportService';
import { dateUtil } from '@/utils/dateUtil';

import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { GridColDef } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';

export default function ReportErrorLog({
    report,
    open,
    onClose
}: {
    report: IReport;
    open: boolean;
    onClose: () => void;
}) {
    const { usecase, year } = useYearUsecase();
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
        ['Year:', year.toString()],
        ['Use Case:', usecase.displayName],
        ['Report Name:', report.reportName],
        ['File Name:', report.attachmentName],
        ['Loaded:', dateUtil().formatDate(report.loadedDate + '')]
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
                    <BaseButton onClick={onClose}>Close</BaseButton>
                </DialogActions>
            </Dialog>
        </>
    );
}
