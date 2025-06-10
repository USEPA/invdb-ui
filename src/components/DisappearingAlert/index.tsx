import React, { useState } from 'react';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import ErrorDisplay from '../common/ErrorDisplay';
import { IApiErrorResponse } from '@/models/IApiErrorResponse';
import BaseButton from '../base/Button';
import { AlertType } from '@/constants/AlertType';

const DisappearingAlert = ({
    message,
    severity,
    duration,
    error = null,
    onClose = () => {}
}: {
    message: string;
    severity: AlertType;
    duration: number | null;
    error?: IApiErrorResponse | null;
    onClose?: () => void;
}) => {
    const [open, setOpen] = useState(true);

    const handleClose = (event, reason) => {
        // Prevent close when clicking on the "escape key" or when clicking on the Alert itself
        if (reason === 'clickaway') {
            return;
        }
        setOpen(false);
        onClose();
    };

    return (
        <Snackbar
            anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            open={open}
            autoHideDuration={error ? null : duration}
            onClose={handleClose}
        >
            <Alert
                severity={severity ? severity : undefined}
                sx={{ width: '100%' }}
                action={
                    <BaseButton color="error" size="small" onClick={handleClose}>
                        <b>CLOSE</b>
                    </BaseButton>
                }
            >
                {message}
                <ErrorDisplay error={error} />
            </Alert>
        </Snackbar>
    );
};

export default DisappearingAlert;
