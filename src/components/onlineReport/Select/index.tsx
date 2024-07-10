import DisappearingAlert from '@/components/DisappearingAlert';
import BaseButton from '@/components/base/Button';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReport } from '@/models/IDimReport';
import { dimService } from '@/services/dimService';
import { CircularProgress, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

export default function ReportSelect() {
    const { usecase, year } = useYearUsecase();
    const queryClient = useQueryClient();
    const [isDisabled, setDisabled] = useState(false);
    const [message, setMessage] = useState('');
    const [alertType, setAlertType] = useState('success');
    const [onlineReport, setOnlineReport] = useState<IDimReport>({
        reportId: 0,
        reportName: '',
        reportTitle: '',
        reportRowsHeader: '',
        reportingYear: 0
    });
    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.DIM_ONLINE_REPORTS(usecase.id, year),
        queryFn: () => dimService().getOnlineReports(usecase.id, year)
    });
    if (isLoading) return <>Loading...</>;
    const onlineReports: IDimReport[] = data ? (data as IDimReport[]) : [];
    const handleClick = () => {
        if (onlineReport) {
            setDisabled(true);
        } else {
            alert('Select Event Type');
        }
    };
    return (
        <>
            <FormControl fullWidth>
                <InputLabel id="event-type-label">Event Type</InputLabel>
                <Select labelId="event-type-label" value={onlineReport.reportId} label="Event Type *">
                    <MenuItem value="0">-- Select --</MenuItem>
                    {onlineReports.map((et, index) => (
                        <MenuItem
                            value={et.reportId}
                            key={index}
                            aria-label={et.reportName}
                            onClick={() => setOnlineReport(et)}
                        >
                            {et.reportName}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
            <br />
            {/* <br /> */}
            <BaseButton size="small" disabled={isDisabled} onClick={handleClick}>
                Display
                {isDisabled && <CircularProgress size={24} color="inherit" />}
            </BaseButton>
            {message && (
                <DisappearingAlert message={message} severity={alertType} duration={6000} />
            )}
        </>
    );
}
