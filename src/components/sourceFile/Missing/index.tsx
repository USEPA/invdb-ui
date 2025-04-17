import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import SummaryInfo from '@/components/common/SummaryInfo';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { ISourceFile } from '@/models/ISourceFile';
import { ISourceName } from '@/models/ISourceName';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { GridColDef } from '@mui/x-data-grid';
import { useState } from 'react';
import { MdOutlineWarning } from 'react-icons/md';

export default function SourceFileMissing({
    sourceNames,
    sourceFiles
}: {
    sourceNames: ISourceName[];
    sourceFiles: ISourceFile[];
}) {
    const { usecase, year } = useYearUsecase();
    const [open, setOpen] = useState(false);
    const summaryInfo = [
        ['Year:', year.toString()],
        ['Use Case:', usecase.displayName]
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
                name: sn.displayName,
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
                <BaseButton
                    variant="text"
                    onClick={() => setOpen(true)}
                    style={{ textTransform: 'none' }}
                >
                    <MdOutlineWarning /> Missing Data Files
                </BaseButton>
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
                    <BaseButton onClick={onClose}>Close</BaseButton>
                </DialogActions>
            </Dialog>
        </>
    );
}
