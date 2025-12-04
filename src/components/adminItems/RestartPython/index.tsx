import Grid from '@mui/material/Grid2';
import { useState } from 'react';
import { CircularProgress } from '@mui/material';
import BaseButton from '@/components/base/Button';
import { useMutation } from '@tanstack/react-query';
import { adminService } from '@/services/adminService';

export default function RestartPythonContainer() {  
    const [buttonDisabled, setButtonDisabled] = useState(false);
     const [message, setMessage] = useState('');

    const targetInit = useMutation({
        mutationFn: async () =>
            adminService().restartPythonService(),
        onSuccess: (data) => {
            setMessage(data.message)
            setTimeout(() => setMessage(''), 5000); // Clear message after 5 seconds
            setButtonDisabled(false);
        },
        onError: (error) => {
            console.log(error);
            setMessage('Error restarting python container.');
            setTimeout(() => setMessage(''), 5000); // Clear message after 5 seconds
            setButtonDisabled(false);
        }
    });

    const invokePythonRestartInit = () => {
        setButtonDisabled(true);
        targetInit.mutate();
    };
    return (
        <>
            <Grid container rowSpacing={1}>
                <Grid size={{ xs: 2 }}>
                    <BaseButton
                        color="primary"
                        variant="contained"
                        onClick={invokePythonRestartInit}
                        disabled={buttonDisabled}
                        startIcon={buttonDisabled ? <CircularProgress size={20} /> : null}
                    >
                     Restart Python
                    </BaseButton>
                </Grid>
                <Grid size={{ xs: 2 }}>
                    <span style={{whiteSpace:'nowrap'}}>{message}</span>
                </Grid>
            </Grid>
        </>
    );
}
