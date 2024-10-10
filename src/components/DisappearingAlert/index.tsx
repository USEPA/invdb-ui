import React, { useState } from 'react';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

const DisappearingAlert = ({ message, severity, duration, onClose = () => {} }) => {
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
            autoHideDuration={duration}
            onClose={handleClose}
        >
            <Alert severity={severity} sx={{ width: '100%' }}>
                {message}
            </Alert>
        </Snackbar>
    );
};

export default DisappearingAlert;
