import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import { useQuery } from '@tanstack/react-query';
import { sourceFileService } from '@/services/sourceFileService';
import { GridColDef } from '@mui/x-data-grid';
import DataTable from '@/components/common/DataTable';
import { ISourceFileErrorLog } from '@/models/ISourceFileErrorLog';
import { ISourceFile } from '@/models/ISourceFile';
import Export from '@/components/common/Export';
import { YearUsecaseContext } from '@/context/YearUsecaseContext';
import { useContext } from 'react';
import SummaryInfo from '@/components/common/SummaryInfo';
import { formatDate } from '@/utils/dateUtil';

export default function SourceFileErrorLog({
    sourceFile,
    open,
    onClose
}: {
    sourceFile: ISourceFile;
    open: boolean;
    onClose: () => void;
}) {
    const context = useContext(YearUsecaseContext);
    const attachmentId = sourceFile.attachmentId;
    const headers: GridColDef[] = [
        {
            field: 'fieldName',
            headerName: 'Column Information Error',
            flex: 0.35
        },
        { field: 'rowNumber', headerName: 'Reference Row', flex: 0.25 },
        {
            field: 'fieldValue',
            headerName: 'Incorrect Value',
            flex: 0.25
        },
        { field: 'explanation', headerName: 'Explanation', flex: 1 }
    ];
    const { isLoading, data } = useQuery({
        queryKey: ['sourceFileErrors', attachmentId],
        queryFn: () => sourceFileService().getErrorLogs(attachmentId)
    });
    const sourceFileErrorLogs: ISourceFileErrorLog[] = data ? (data as ISourceFileErrorLog[]) : [];
    const summaryInfo = [
        ['Year:', context.year.toString()],
        ['Use Case:', context.usecase.displayName],
        ['Source Name:', sourceFile.sourceName],
        ['Data File Name:', sourceFile.attachmentName],
        ['Loaded:', formatDate(sourceFile.loadedDate + '')]
    ];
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
                <DialogTitle id="alert-dialog-title">Data File Load Errors</DialogTitle>
                <DialogContent>
                    <SummaryInfo data={summaryInfo} />
                    <br />
                    <br />
                    <DataTable
                        columns={headers}
                        rows={sourceFileErrorLogs}
                        rowIdColumn="logId"
                        loading={isLoading}
                    />
                </DialogContent>
                <DialogActions>
                    <Export
                        summaryInfo={summaryInfo}
                        data={sourceFileErrorLogs}
                        exportFilename="Error Logs"
                    />
                    <Button onClick={onClose}>Close</Button>
                </DialogActions>
            </Dialog>
        </>
    );
}
