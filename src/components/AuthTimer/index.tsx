import { useAuth } from '@/context/AuthContext';
import { useEffect, useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import BaseButton from '../base/Button';

export default function AuthTimer() {
    const { token, logout } = useAuth();
    const [showWarningDialog, setShowWarningDialog] = useState(false);

    useEffect(() => {
        const expirationTime = token?.expires_at ? token.expires_at : 0;
        const warningTime = expirationTime - 300 * 1000; // 5 mins before expiration
        const now = Date.now();
        const warningDelay = warningTime - now;
        const logoutDelay = expirationTime - now;
        let warningTimer;
        let logoutTimer;
        if (warningDelay > 0) {
            warningTimer = setTimeout(() => {
                setShowWarningDialog(true);
            }, warningDelay);
        }
        if (logoutDelay > 0) {
            logoutTimer = setTimeout(() => {
                logout(true);
            }, logoutDelay);
        }
        return () => {
            clearTimeout(warningTimer);
            clearTimeout(logoutTimer);
        };
    }, [token]);
    const handleWarningDialogClose = () => {
        setShowWarningDialog(false);
    };
    return (
        <Dialog
            open={showWarningDialog}
            onClose={handleWarningDialogClose}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
        >
            <DialogTitle id="alert-dialog-title">{'Session Expired'}</DialogTitle>
            <DialogContent>
                <DialogContentText id="alert-dialog-description">
                    Your session is going to expire in 5 minutes.
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                <BaseButton onClick={handleWarningDialogClose} color="primary" autoFocus>
                    Ok
                </BaseButton>
            </DialogActions>
        </Dialog>
    );
}
