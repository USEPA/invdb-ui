import BaseButton from '@/components/base/Button';
import BaseJsonTree from '@/components/base/JsonTree';
import { CircularProgress } from '@mui/material';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { QueryKey, useQuery } from '@tanstack/react-query';

export default function JsonView({
    queryFunction,
    queryKey,
    open,
    handleClose,
    filename
}: {
    queryFunction: () => Promise<any>;
    queryKey: QueryKey;
    open: boolean;
    handleClose: () => void;
    filename: string;
}) {
    const { isLoading, isError, data, error } = useQuery({
        queryKey: queryKey,
        queryFn: queryFunction
    });
    return (
        <Dialog
            open={open}
            onClose={handleClose}
            scroll="paper"
            aria-labelledby="alert-dialog-title"
            maxWidth="lg"
            fullWidth
            sx={{
                '& .MuiDialog-paper': {
                    height: '90vh' // Set full height
                }
            }}
        >
            <DialogTitle id="alert-dialog-title">{filename}</DialogTitle>
            <DialogContent>
                {isLoading ? (
                    <CircularProgress />
                ) : isError ? (
                    <div>Error: {(error as Error).message}</div>
                ) : (
                    <BaseJsonTree data={data} />
                )}
            </DialogContent>
            <DialogActions>
                <BaseButton onClick={handleClose}>Close</BaseButton>
            </DialogActions>
        </Dialog>
    );
}
