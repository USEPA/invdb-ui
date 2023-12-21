import { FileDropzone } from '@/components/common/FileDropzone';
import { useState, useContext } from 'react';
import { validateSourceFile } from './validateSourceFile';
import { FileError } from '@/models/FileError';
import { checkFileSize } from '@/utils/checkFileSize';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { dimService } from '@/services/dimService';
import { YearUsecaseContext } from '@/context/YearUsecaseContext';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import { ISourceName } from '@/models/ISourceName';
import { sourceFileService } from '@/services/sourceFileService';
import CircularProgress from '@mui/material/CircularProgress';
import { validateReport } from './validateReport';

export default function FileUpload({ fileType }: { fileType: 'sourcefile' | 'report' }) {
    const context = useContext(YearUsecaseContext);
    const [fileErrors, setFileErrors] = useState<FileError[]>([]);
    const [openErrDialog, setOpenErrDialog] = useState(false);
    const [isDisabled, setDisabled] = useState(false);
    const [fileUpload, setFileUpload] = useState(false);
    const queryClient = useQueryClient();
    const { isLoading, data } = useQuery({
        queryKey: ['sourceNames', context.usecase.id],
        queryFn: () => dimService().getSourceNamesByLayer(context.usecase.id)
    });
    let queryKeyName = '';
    const addFiles = useMutation({
        mutationFn: async (formData: FormData) => {
            let resp;
            switch (fileType) {
                case 'sourcefile':
                    queryKeyName = 'sourceFiles';
                    resp = await sourceFileService().createSourceFiles(formData);
                    break;
                case 'report':
                    queryKeyName = 'reports';
                    resp = await new Promise((resolve) => setTimeout(resolve, 10000));
            }
            setDisabled(false);
            return resp;
            //await new Promise((resolve) => setTimeout(resolve, 10000));
        },
        onError: () => {
            setDisabled(false);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: [queryKeyName, context.usecase.id, context.year]
            });
        }
    });
    if (isLoading) return <div>Loading...</div>;
    const sourceNames: ISourceName[] = data as ISourceName[];

    const handleDrop = async (files: File[]) => {
        setDisabled(true);
        addFiles.reset();
        const fileSizeError = checkFileSize(files);
        if (fileSizeError) {
            alert(fileSizeError);
            return;
        }
        const formData = new FormData();
        const flErrs: FileError[] = [];

        // forEach is not promise-aware so we are using for-loop
        for (let index = 0; index < files.length; index++) {
            // Process the uploaded files.
            const file: File = files[index];
            let errors = [];
            switch (fileType) {
                case 'sourcefile':
                    errors = await validateSourceFile(file, sourceNames, context.year);
                    break;
                case 'report':
                    errors = await validateReport(file, sourceNames, context.year);
            }
            if (errors.length > 0) {
                flErrs.push(new FileError(file.name, errors));
            } else {
                setFileUpload(true);
                formData.append('files', file);
            }
        }
        setFileErrors([...flErrs]);
        if (formData.has('files')) {
            formData.append('layer', context.usecase.id + '');
            formData.append('year', context.year + '');
            addFiles.mutate(formData);
        } else {
            setDisabled(false);
        }
    };
    const handleClickFileErrors = () => {
        setOpenErrDialog(true);
    };
    const handleClose = () => {
        setOpenErrDialog(false);
    };
    return (
        <>
            {isDisabled && (
                <div
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: 'rgba(255, 255, 255, 0.7)',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 9999
                    }}
                >
                    <CircularProgress />
                </div>
            )}
            <FileDropzone onDrop={handleDrop} />
            {fileErrors.length > 0 && (
                <Alert
                    severity="error"
                    action={
                        <Button color="inherit" size="small" onClick={handleClickFileErrors}>
                            DETAILS
                        </Button>
                    }
                >
                    Error uploading one or more Data files.
                </Alert>
            )}
            {fileUpload && (
                <>
                    {addFiles.isLoading ? (
                        <div>Uploading one or more Data Files...</div>
                    ) : (
                        <>
                            {addFiles.isError ? (
                                <Alert severity="error" sx={{ width: '100%' }}>
                                    Unknown internal error occurred uploading one or more Data Files
                                </Alert>
                            ) : null}
                            {addFiles.isSuccess ? (
                                <Alert severity="success" sx={{ width: '100%' }}>
                                    Successfully uploaded one or more Data Files
                                </Alert>
                            ) : null}
                        </>
                    )}
                </>
            )}
            <Dialog
                open={openErrDialog}
                onClose={handleClose}
                scroll="paper"
                aria-labelledby="alert-dialog-title"
                maxWidth="md"
                fullWidth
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
                                        <li key={`${index1}loc`}>{error}</li>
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
