import { useYearUsecase } from '@/context/YearUsecaseContext';
import Select from '@mui/material/Select';
import Grid from '@mui/material/Grid2';
import MenuItem from '@mui/material/MenuItem';
import { useState } from 'react';
import { Alert, CircularProgress, Typography } from '@mui/material';
import BaseButton from '@/components/base/Button';
import { useMutation } from '@tanstack/react-query';
import { adminService } from '@/services/adminService';

const generateYears = (num: number): number[] => {
    return [num, num + 1, num + 2, num + 3];
};

export default function AdminTargetYearInit() {
    const defaultYear = useYearUsecase().usecase.defaultYear;
    const targetYears: number[] = generateYears(defaultYear);
    const sourceYears: number[] = generateYears(defaultYear - 1);
    const [message, setMessage] = useState('');
    const [buttonDisabled, setButtonDisabled] = useState(false);
    const [selectedTargetYear, setSelectedTargetYear] = useState<number>(defaultYear);
    const [selectedSourceYear, setSelectedSourceYear] = useState<number>(defaultYear - 1);
    const targetYearInit = useMutation({
        mutationFn: async () =>
            adminService().invokeTargetYearInit(selectedTargetYear, selectedSourceYear),
        onSuccess: (data) => {
            if (data === 'failure') setMessage('Data already exits for this year');
            else setMessage('Target year initialized successfully');
            setTimeout(() => setMessage(''), 5000); // Clear message after 5 seconds
            setButtonDisabled(false);
        },
        onError: (error) => {
            console.log(error);
            setMessage('Error initializing target year. Check logs for details.');
            setTimeout(() => setMessage(''), 5000); // Clear message after 5 seconds
            setButtonDisabled(false);
        }
    });
    const invokeTargetYearInit = () => {
        setButtonDisabled(true);
        targetYearInit.mutate();
    };
    return (
        <>
            {message && (
                <Alert
                    severity={
                        message.includes('successfully')
                            ? 'success'
                            : message.includes('Error')
                            ? 'error'
                            : 'warning'
                    }
                >
                    {message}
                </Alert>
            )}
            <br />
            <Grid container rowSpacing={1}>
                <Grid size={{ xs: 2 }}>
                    <Typography variant="body2">Select Target Year</Typography>
                </Grid>
                <Grid size={{ xs: 10 }}>
                    <Select size="small" value={selectedTargetYear} label="Version">
                        {targetYears.map((yr, index) => (
                            <MenuItem
                                value={yr}
                                key={index}
                                aria-label={yr + ' year'}
                                onClick={() => setSelectedTargetYear(yr)}
                            >
                                {yr}
                            </MenuItem>
                        ))}
                    </Select>
                </Grid>
                <Grid size={{ xs: 2 }}>
                    <Typography variant="body2">Select Source Year</Typography>
                </Grid>
                <Grid size={{ xs: 10 }}>
                    <Select size="small" value={selectedSourceYear} label="Version">
                        {sourceYears.map((yr, index) => (
                            <MenuItem
                                value={yr}
                                key={index}
                                aria-label={yr + ' year'}
                                onClick={() => setSelectedSourceYear(yr)}
                            >
                                {yr}
                            </MenuItem>
                        ))}
                    </Select>
                </Grid>
                <Grid size={{ xs: 2 }}>
                    <BaseButton
                        color="primary"
                        onClick={invokeTargetYearInit}
                        disabled={buttonDisabled}
                        startIcon={buttonDisabled ? <CircularProgress size={20} /> : null}
                    >
                        Initialize
                    </BaseButton>
                </Grid>
            </Grid>
        </>
    );
}
