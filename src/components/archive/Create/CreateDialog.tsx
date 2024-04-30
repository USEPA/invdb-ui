import BaseButton from '@/components/base/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';

export default function CreateDialog({
    open,
    onClose,
    onCreate
}: {
    open: boolean;
    onCreate: () => void;
    onClose: () => void;
}) {
    return (
        <Dialog
            open={open}
            onClose={onClose}
            scroll="paper"
            aria-labelledby="alert-dialog-title"
            maxWidth="lg"
            fullWidth
        >
            <DialogTitle id="alert-dialog-title">Data File Summary</DialogTitle>
            <DialogContent></DialogContent>
            <DialogActions>
                <BaseButton onClick={onCreate}>Create Archive</BaseButton>
                <BaseButton onClick={onClose}>Cancel</BaseButton>
            </DialogActions>
        </Dialog>
    );
}
