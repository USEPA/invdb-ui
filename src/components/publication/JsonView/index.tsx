import { QUERY_KEY } from '@/constants/QueryKey';
import { publicationService } from '@/services/publicationService';
import { useQuery } from '@tanstack/react-query';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import { CircularProgress } from '@mui/material';

export default function JsonView({
    pubObjectId,
    open,
    handleClose
}: {
    pubObjectId: number;
    open: boolean;
    handleClose: () => void;
}) {
    const { isLoading, isError, data, error } = useQuery({
        queryKey: QUERY_KEY.PUB_OBJECT_RAWDATA(pubObjectId),
        queryFn: () => publicationService().getPubObjRawData(pubObjectId)
    });
    return (
        <Dialog
            open={open}
            onClose={handleClose}
            scroll="paper"
            aria-labelledby="alert-dialog-title"
            maxWidth="lg"
            fullWidth
        >
            <DialogTitle id="alert-dialog-title">Data File History</DialogTitle>
            <DialogContent>
                {isLoading ? (
                    <CircularProgress />
                ) : isError ? (
                    <div>Error: {(error as Error).message}</div>
                ) : (
                    <pre>{JSON.stringify(data, null, 2)}</pre>
                )}
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose}>Close</Button>
            </DialogActions>
        </Dialog>
    );
}
