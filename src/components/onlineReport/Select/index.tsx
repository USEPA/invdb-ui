import DisappearingAlert from '@/components/DisappearingAlert';
import BaseButton from '@/components/base/Button';
import { LocalStorage } from '@/models/LocalStorage';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReport } from '@/models/IDimReport';
import { dimService } from '@/services/dimService';
import { CircularProgress, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/context/AuthContext';

import { Dispatch, SetStateAction, useState } from 'react';
import { useStore } from '@/store';
import RefreshReport from '../Refresh';

export default function ReportSelect({
    selectedReport,
    setSelectedReport
}: {
    selectedReport: IDimReport;
    setSelectedReport: Dispatch<SetStateAction<IDimReport>>;
}) {
    const { user } = useAuth();
    const { usecase, year } = useYearUsecase();
    const queryClient = useQueryClient();
    const [isDisabled, setDisabled] = useState(false);
    const [message, setMessage] = useState('');
    const [alertType, setAlertType] = useState('success');

    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.DIM_ONLINE_REPORTS_LIST(usecase.id, year),
        queryFn: () => dimService().getOnlineReports(usecase.id, year)
    });
    
    const onlineReports: IDimReport[] = data ? (data as IDimReport[]) : [];
    const blankSelect: IDimReport = {
        reportId: 0,
        reportName: '',
        reportTitle: '',
        reportRowsHeader: '',
        reportRefreshDate: '',
        refreshStatus: '',
        reportingYear: 0,
        reportLastGenerated: ''
    };
    
    if (isLoading) return <>Loading...</>;

    return (
        <>
            <FormControl fullWidth>
                <InputLabel id="event-type-label">Report Name</InputLabel>
                <Select
                    labelId="event-type-label"
                    value={selectedReport.reportId}
                    label="Report Name *"
                >
                    <MenuItem
                        value="0"
                        onClick={() => {
                            setSelectedReport(blankSelect);
                        }}
                    >
                        -- Select --
                    </MenuItem>
                    {onlineReports.map((et, index) => (
                        <MenuItem
                            value={et.reportId}
                            key={index}
                            aria-label={et.reportName}
                            onClick={() => {
                                setSelectedReport(et);
                            }}
                        >
                            {et.reportName}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
            <br />
            <RefreshReport selectedReport={selectedReport} setSelectedReport={setSelectedReport} />
            {message && (
                <DisappearingAlert message={message} severity={alertType} duration={6000} />
            )}
        </>
    );
}
