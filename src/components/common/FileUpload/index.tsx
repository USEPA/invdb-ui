import { FileDropzone } from '@/components/common/FileDropzone';
import { SyntheticEvent, useState } from 'react';
import { FileError } from '@/models/FileError';
import { checkFileSize } from '@/utils/checkFileSize';
import { QueryKey, useMutation, useQueryClient } from '@tanstack/react-query';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import CircularProgress from '@mui/material/CircularProgress';
import { Accordion, AccordionDetails, AccordionSummary } from '@/components/base/Accordion';
import { MdOutlineWarningAmber } from 'react-icons/md';

export default function FileUpload({
    queryFunction,
    invalidateQueryKey,
    formDataAdditionalParams,
    fileValidateFn
}: {
    queryFunction: (formData: FormData) => Promise<any>;
    invalidateQueryKey: QueryKey;
    formDataAdditionalParams?: { paramName: string; paramValue: string }[];
    fileValidateFn?: (file: File) => Promise<any>;
}) {
    const [fileErrors, setFileErrors] = useState<FileError[]>([]);
    const [openErrDialog, setOpenErrDialog] = useState(false);
    const [isDisabled, setDisabled] = useState(false);
    const [fileUpload, setFileUpload] = useState(false);
    const [expanded, setExpanded] = useState<string | false>(false);
    const queryClient = useQueryClient();
    const addFiles = useMutation({
        mutationFn: async (formData: FormData) => {
            const resp = await queryFunction(formData);
            setDisabled(false);
            return resp;
        },
        onError: (error) => {
            console.log(error);
            setDisabled(false);
        },
        onSettled: () => {
            queryClient.invalidateQueries({
                queryKey: invalidateQueryKey
            });
        }
    });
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
            if (fileValidateFn) {
                errors = await fileValidateFn(file);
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
            formDataAdditionalParams?.forEach((param) => {
                formData.append(param.paramName, param.paramValue);
            });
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

    const handleChange = (panel: string) => (event: SyntheticEvent, isExpanded: boolean) => {
        setExpanded(isExpanded ? panel : false);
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
                    {fileErrors.map((fe, index) => (
                        <Accordion
                            expanded={expanded === fe.fileName}
                            onChange={handleChange(fe.fileName)}
                        >
                            <AccordionSummary
                                aria-controls={`${fe.fileName}-content`}
                                id={`${fe.fileName}-header`}
                            >
                                {fe.fileName}
                            </AccordionSummary>
                            <AccordionDetails>
                                <ul key={index}>
                                    {fe.errors.map((error, index1) => (
                                        <li key={`${index1}loc`}>{error}</li>
                                    ))}
                                </ul>
                            </AccordionDetails>
                        </Accordion>
                    ))}
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>OK</Button>
                </DialogActions>
            </Dialog>
        </>
    );
}
