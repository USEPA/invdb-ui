import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import { useQuery } from '@tanstack/react-query';
import { dataFileService } from '@/services/dataFileService';
import { GridColDef } from '@mui/x-data-grid';
import DataTable from '@/components/DataTable';
import CircularProgress from '@mui/material/CircularProgress';
import { ISourceFileErrorLog } from '@/models/ISourceFileErrorLog';
import { ISourceFile } from '@/models/ISourceFile';

export default function DataFileErrorLog({
    sourceFile,
    open,
    onClose
}: {
    sourceFile: ISourceFile;
    open: boolean;
    onClose: () => void;
}) {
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
        queryKey: ['dataFileErrors', attachmentId],
        queryFn: () => dataFileService().getErrorLogs(attachmentId)
    });
    const sourceFileErrorLogs: ISourceFileErrorLog[] = data ? (data as ISourceFileErrorLog[]) : [];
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
                    {isLoading ? (
                        <CircularProgress />
                    ) : (
                        <>
                            <DataTable
                                columns={headers}
                                rows={sourceFileErrorLogs}
                                rowIdColumn="logId"
                                loading={isLoading}
                            />
                        </>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose}>Close</Button>
                </DialogActions>
            </Dialog>
        </>
    );
}
