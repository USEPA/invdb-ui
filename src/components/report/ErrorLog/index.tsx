import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import { useQuery } from '@tanstack/react-query';
import { sourceFileService } from '@/services/sourceFileService';
import { GridColDef } from '@mui/x-data-grid';
import DataTable from '@/components/base/DataTable';
import { ISourceFileErrorLog } from '@/models/ISourceFileErrorLog';
import { ISourceFile } from '@/models/ISourceFile';
import DataFileSummary from '../Summary';
import Export from '@/components/base/Export';
import { YearUsecaseContext } from '@/context/YearUsecaseContext';
import { useContext } from 'react';

export default function DataFileErrorLog({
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
        queryKey: ['dataFileErrors', attachmentId],
        queryFn: () => sourceFileService().getErrorLogs(attachmentId)
    });
    const sourceFileErrorLogs: ISourceFileErrorLog[] = data ? (data as ISourceFileErrorLog[]) : [];
    console.log('sourcefile: ', sourceFileErrorLogs);
    const summaryInfo = [
        ['Source Name:', sourceFile.sourceName],
        ['File Name:', sourceFile.attachmentName],
        ['Date Uploaded:', sourceFile.loadedDate],
        ['Pub Year:', context.year],
        ['Layer:', context.usecase.displayName]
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
                    <DataFileSummary
                        sourceFile={sourceFile}
                        year={context.year}
                        layer={context.usecase.displayName}
                    />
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
