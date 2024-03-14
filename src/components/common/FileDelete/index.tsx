import Button from '@mui/material/Button';
import { useState } from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import { MdDeleteForever } from 'react-icons/md';
import { QueryKey, useMutation, useQueryClient } from '@tanstack/react-query';
import BaseButton from '@/components/base/Button';

export function FileDelete({
    fileIds,
    invalidateQueryKey,
    queryFunction
}: {
    fileIds: number[];
    invalidateQueryKey: QueryKey;
    queryFunction: (ids: number[]) => Promise<any>;
}) {
    const [isLoading, setIsLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const [isError, setIsError] = useState(false);
    const queryClient = useQueryClient();
    const deleteFiles = useMutation({
        mutationFn: async () => {
            const resp = await queryFunction(fileIds);
            setIsLoading(false);
            setIsError(false);
            return resp;
        },
        onError: () => {
            setIsError(true);
            setOpen(true);
            setIsLoading(false);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: invalidateQueryKey
            });
        }
    });
    const handleDelete = () => {
        if (fileIds && fileIds.length <= 0)
            return alert('Please select atleast one file to delete');
        setIsLoading(true);
        deleteFiles.reset();
        deleteFiles.mutate();
    };

    return (
        <div>
            <BaseButton
                variant="text"
                onClick={handleDelete}
                disabled={isLoading}
                style={{ textTransform: 'none' }}
            >
                <MdDeleteForever /> Delete Selected&nbsp;
                {isLoading && <CircularProgress size={24} color="inherit" />}
            </BaseButton>
            <Snackbar
                open={open}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                autoHideDuration={6000}
                onClose={() => setOpen(false)}
            >
                <Alert
                    onClose={() => setOpen(false)}
                    severity={isError ? 'error' : 'success'}
                    sx={{ width: '100%' }}
                >
                    {isError ? 'Error deleting files' : 'Successfully deleted files'}
                </Alert>
            </Snackbar>
        </div>
    );
}
