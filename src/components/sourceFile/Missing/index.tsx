import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import { MdOutlineWarning } from 'react-icons/md';
import { useState, useContext } from 'react';
import SummaryInfo from '@/components/common/SummaryInfo';
import { YearUsecaseContext } from '@/context/YearUsecaseContext';
import DataTable from '@/components/base/DataTable';
import { GridColDef } from '@mui/x-data-grid';
import { ISourceName } from '@/models/ISourceName';
import { ISourceFile } from '@/models/ISourceFile';

export default function SourceFileMissing({
    sourceNames,
    sourceFiles
}: {
    sourceNames: ISourceName[];
    sourceFiles: ISourceFile[];
}) {
    const context = useContext(YearUsecaseContext);
    const [open, setOpen] = useState(false);
    const summaryInfo = [
        ['Year:', context.year.toString()],
        ['Use Case:', context.usecase.displayName]
    ];
    const missingSourceFiles: { id: number; name: string; uploaded: string; processed: string }[] =
        [];
    const headers: GridColDef[] = [
        {
            field: 'name',
            headerName: 'Source Name',
            flex: 1
        },
        {
            field: 'uploaded',
            headerName: 'Uploaded?',
            flex: 0.25
        },
        {
            field: 'processed',
            headerName: 'Processed?',
            flex: 0.25
        }
    ];
    sourceNames.forEach((sn) => {
        const sourceFile = sourceFiles.find((sf) => sf.sourceNameId === sn.id);
        let isUploaded;
        let isProcessed;
        if (sourceFile) {
            isUploaded = sourceFile.lastAttchLinkedDt ? 'YES' : 'NO';
            isProcessed = sourceFile.processedDate ? 'YES' : 'NO';
        } else {
            isUploaded = 'NO';
            isProcessed = 'NO';
        }
        if (isProcessed === 'NO') {
            missingSourceFiles.push({
                id: sn.id,
                name: sn.name,
                uploaded: isUploaded,
                processed: isProcessed
            });
        }
    });
    const onClose = () => {
        setOpen(false);
    };
    return (
        <>
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    alignItems: 'center',
                    padding: '10px'
                }}
            >
                <Button
                    variant="text"
                    onClick={() => setOpen(true)}
                    style={{ textTransform: 'none' }}
                >
                    <MdOutlineWarning /> Missing Data Files
                </Button>
            </div>
            <Dialog
                open={open}
                onClose={onClose}
                scroll="paper"
                aria-labelledby="alert-dialog-title"
                maxWidth="lg"
                fullWidth
            >
                <DialogTitle id="alert-dialog-title">Missing Source Files</DialogTitle>
                <DialogContent>
                    The table below lists all expected Data Files, for the Year and Use Case, that
                    have not yet been uploaded and/or processed.
                    <SummaryInfo data={summaryInfo} />
                    <br />
                    <br />
                    <DataTable columns={headers} rows={missingSourceFiles} />
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose}>Close</Button>
                </DialogActions>
            </Dialog>
        </>
    );
}
