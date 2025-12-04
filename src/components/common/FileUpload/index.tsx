import DisappearingAlert from '@/components/DisappearingAlert';
import Loading from '@/components/Loading';
import { Accordion, AccordionDetails, AccordionSummary } from '@/components/base/Accordion';
import BaseButton from '@/components/base/Button';
import { FileDropzone } from '@/components/common/FileDropzone';
import { FileError } from '@/models/FileError';
import { IApiErrorResponse } from '@/models/IApiErrorResponse';
import { checkFileSize } from '@/utils/checkFileSize';
import { Snackbar } from '@mui/material';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { QueryKey, useMutation, useQueryClient } from '@tanstack/react-query';
import { SyntheticEvent, useState } from 'react';

export default function FileUpload({
    queryFunction,
    invalidateQueryKey,
    formDataAdditionalParams,
    fileValidateFn,
    allowCsvJson
}: {
    queryFunction: (formData: FormData) => Promise<any>;
    invalidateQueryKey: QueryKey;
    formDataAdditionalParams?: { paramName: string; paramValue: string }[];
    fileValidateFn?: (file: File) => Promise<any>;
    allowCsvJson?: boolean;
}) {
    const [fileErrors, setFileErrors] = useState<FileError[]>([]);
    const [openErrDialog, setOpenErrDialog] = useState(false);
    const [openErrSnackbar, setOpenErrSnackbar] = useState(false);
    const [isDisabled, setDisabled] = useState(false);
    const [fileUpload, setFileUpload] = useState(false);
    const [expanded, setExpanded] = useState<string | false>(false);
    const [error, setError] = useState<IApiErrorResponse | null>(null);
    const queryClient = useQueryClient();
    const addFiles = useMutation({
        mutationFn: async (formData: FormData) => {
            const resp = await queryFunction(formData);
            setDisabled(false);
            return resp;
        },
        onError: (err: any) => {
            setDisabled(false);
            setError(err.response && err.response.data ? err.response.data : null);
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
            setDisabled(false);
            return;
        }
        const formData = new FormData();
        const flErrs: FileError[] = [];

        // forEach is not promise-aware so we are using for-loop
        for (let index = 0; index < files.length; index++) {
            // Process the uploaded files.
            const file: File = files[index];
            let fErrors = [];
            if (fileValidateFn) {
                fErrors = await fileValidateFn(file);
            }
            if (fErrors.length > 0) {
                flErrs.push(new FileError(file.name, fErrors));
            } else {
                setFileUpload(true);
                formData.append('files', file);
            }
        }
        setFileErrors([...flErrs]);
        if (flErrs.length > 0) {
            setOpenErrSnackbar(true);
        }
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
        setOpenErrSnackbar(false);
    };
    const handleClose = () => {
        setOpenErrDialog(false);
    };

    const handleChange = (panel: string) => (event: SyntheticEvent, isExpanded: boolean) => {
        setExpanded(isExpanded ? panel : false);
    };
    return (
        <>
            {isDisabled && <Loading />}
            <FileDropzone onDrop={handleDrop} allowCsvJson={allowCsvJson} />
            <Snackbar
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                open={openErrSnackbar}
                onClose={() => setOpenErrSnackbar(false)}
            >
                <Alert
                    severity="error"
                    action={
                        <BaseButton color="error" size="small" onClick={handleClickFileErrors}>
                            <b>DETAILS</b>
                        </BaseButton>
                    }
                >
                    Error uploading one or more Data files.
                </Alert>
            </Snackbar>
            {fileUpload && (
                <>
                    {addFiles.isLoading ? (
                        <div>Uploading one or more Data Files...</div>
                    ) : (
                        <>
                            {addFiles.isError ? (
                                <DisappearingAlert
                                    message="Error uploading one or more Data Files"
                                    severity="error"
                                    error={error}
                                    duration={null}
                                />
                            ) : null}
                            {addFiles.isSuccess ? (
                                <DisappearingAlert
                                    message="Successfully uploaded one or more Data Files"
                                    severity="success"
                                    duration={6000}
                                />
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
                            key={index}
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
