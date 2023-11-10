import { FileUpload } from '@/components/FileUpload';
import { useState, useContext, useEffect } from 'react';
import { validateDataFile } from './validate';
import { FileError } from '@/models/FileError';
import { checkFileSize } from '@/utils/checkFileSize';
import { useQuery } from '@tanstack/react-query';
import { dimService } from '@/services/dimService';
import { YearUsecaseContext } from '@/context/YearUsecaseContext';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import { ISourceName } from '@/models/ISourceName';
import { dataFileService } from '@/services/dataFileService';

export default function DataFileUpload() {
    const context = useContext(YearUsecaseContext);
    const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
    const [fileErrors, setFileErrors] = useState<FileError[]>([]);
    const [openErrDialog, setOpenErrDialog] = useState(false);
    const sourceNames: ISourceName[] = [];
    const { isLoading, data } = useQuery({
        queryKey: ['sourceNames', context.usecase.id],
        queryFn: () => dimService().getSourceNamesByLayer(context.usecase.id)
    });
    useEffect(() => {
        if (!isLoading && data) {
            sourceNames.splice(0);
            sourceNames.push(...(data as ISourceName[])); //.map((srcName) => srcName.name));
        }
    }, [isLoading, data]);
    const handleDrop = async (files: File[]) => {
        const fileSizeError = checkFileSize(files);
        if (fileSizeError) {
            alert(fileSizeError);
            return;
        }
        const formData = new FormData();
        const flErrs: FileError[] = [];
        let isFileToUpload = false;
        // forEach is not promise-aware so we are using for-loop
        for (let index = 0; index < files.length; index++) {
            // Process the uploaded files.
            const file: File = files[index];
            const result = await validateDataFile(file, sourceNames);
            if (result.errors.length > 0) {
                flErrs.push(new FileError(file.name, result.errors));
            } else {
                isFileToUpload = true;
                formData.append('files', file);
            }
        }
        setFileErrors([...flErrs]);
        if (isFileToUpload) {
            formData.append('layer', context.usecase.id + '');
            formData.append('year', context.year + '');
            dataFileService().createSourceFiles(formData);
        }
        // setUploadedFiles(files);
    };
    const handleClickFileErrors = () => {
        setOpenErrDialog(true);
    };
    const handleClose = () => {
        setOpenErrDialog(false);
    };
    return (
        <>
            <FileUpload onDrop={handleDrop} />
            {fileErrors.length > 0 ? (
                <Alert
                    severity="error"
                    action={
                        <Button color="inherit" size="small" onClick={handleClickFileErrors}>
                            DETAILS
                        </Button>
                    }
                >
                    Error uploading one or more files.
                </Alert>
            ) : (
                uploadedFiles.length > 0 && (
                    <Alert severity="success">Successfully uploaded files</Alert>
                )
            )}
            <Dialog
                open={openErrDialog}
                onClose={handleClose}
                scroll="paper"
                aria-labelledby="alert-dialog-title"
            >
                <DialogTitle id="alert-dialog-title">File Errors</DialogTitle>
                <DialogContent>
                    <ul>
                        {fileErrors.map((fe, index) => (
                            <li key={fe.fileName}>
                                <b>
                                    <i>{fe.fileName}</i>
                                </b>
                                <ul key={index}>
                                    {fe.errors.map((error, index1) => (
                                        <li key={`${index1}loc`}>
                                            {error.errorLoc && error.errorLoc + ': '}
                                            {error.errorMsg}
                                        </li>
                                    ))}
                                </ul>
                                <br />
                            </li>
                        ))}
                    </ul>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>OK</Button>
                </DialogActions>
            </Dialog>
        </>
    );
}
