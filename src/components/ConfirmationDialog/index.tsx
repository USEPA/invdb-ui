import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import BaseButton from '../base/Button';

export default function ConfirmationDialog({
    open,
    onClose,
    onConfirm,
    dialogTxt = 'Are you sure you want to perform this action?'
}: {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    dialogTxt?: string;
}) {
    return (
        <Dialog
            open={open}
            onClose={onClose}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
        >
            <DialogTitle id="alert-dialog-title">Confirm Action</DialogTitle>
            <DialogContent>
                <DialogContentText id="alert-dialog-description">{dialogTxt}</DialogContentText>
            </DialogContent>
            <DialogActions>
                <BaseButton onClick={onClose} color="primary">
                    No
                </BaseButton>
                <BaseButton onClick={onConfirm} color="primary" autoFocus>
                    Yes
                </BaseButton>
            </DialogActions>
        </Dialog>
    );
}
