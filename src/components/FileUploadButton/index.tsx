import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import { QueryKey, useMutation, useQueryClient } from '@tanstack/react-query';
import { useRef, useState } from 'react';
import CircularProgress from '@mui/material/CircularProgress';

export default function FileUploadButton({
    buttonName,
    queryFunction,
    invalidateQueryKey,
    formDataAdditionalParams,
    fileValidateFn
}: {
    buttonName: string;
    queryFunction: (formData: FormData) => Promise<any>;
    invalidateQueryKey: QueryKey;
    formDataAdditionalParams?: { paramName: string; paramValue: string }[];
    fileValidateFn?: (file: File) => Promise<any>;
}) {
    const queryClient = useQueryClient();
    const [errors, setErrors] = useState<string[]>([]);
    const [openErrDialog, setOpenErrDialog] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isDisabled, setDisabled] = useState(false);
    const handleButtonClick = () => {
        // Trigger file input click event
        fileInputRef.current?.click();
    };
    const handleFileChange = async (event) => {
        setDisabled(true);
        addFiles.reset();
        const file: File = event.target.files[0];
        const formData = new FormData();
        let errs = [];
        if (fileValidateFn) {
            errs = await fileValidateFn(file);
        }
        if (errs.length > 0) {
            setErrors(errs);
            setOpenErrDialog(true);
            setDisabled(false);
        } else {
            formData.append('file', file);
            formDataAdditionalParams?.forEach((param) => {
                formData.append(param.paramName, param.paramValue);
            });
            addFiles.mutate(formData);
        }
    };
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
            <div>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                    accept=".xlsx" // Specify accepted file types if needed
                    multiple={false} // Allow only one file to be selected
                />
                <Button variant="contained" onClick={handleButtonClick}>
                    {buttonName}
                </Button>
            </div>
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
                        {errors.map((error, index1) => (
                            <li key={`${index1}loc`}>{error}</li>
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
