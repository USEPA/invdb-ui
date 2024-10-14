import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReport } from '@/models/IDimReport';
import { dimService } from '@/services/dimService';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { useQuery } from '@tanstack/react-query';

import React, { Dispatch, SetStateAction, useState } from 'react';

export default function OnlineReportSelect({
    setSelectedReport
}: {
    setSelectedReport: Dispatch<SetStateAction<IDimReport>>;
}) {
    const { usecase, year } = useYearUsecase();
    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.DIM_REPORTS(usecase.id, year),
        queryFn: () => dimService().getReports(usecase.id, year)
    });
    const [reportId, setReportId] = useState('');
    const [refreshStatus, setRefreshStatus] = useState('');

    const onlineReports: IDimReport[] = data ? (data as IDimReport[]) : [];

    const handleReportChange = (event) => {
        setReportId(event.target.value);
        const selectedRpt = onlineReports.find((r) => r.reportId === event.target.value);
        if (selectedRpt) {
            setRefreshStatus(selectedRpt.refreshStatus);
            setSelectedReport(selectedRpt);
        }
    };

    if (isLoading) return <>Loading...</>;

    return (
        <>
            <FormControl fullWidth>
                <InputLabel id="event-type-label">
                    {reportId ? 'Report Name' : '-- Select Report --'}
                </InputLabel>
                <Select
                    labelId="event-type-label"
                    value={reportId}
                    label={reportId ? 'Report Name' : '-- Select Report --'}
                    onChange={handleReportChange}
                >
                    {onlineReports.map((et, index) => (
                        <MenuItem value={et.reportId} key={index} aria-label={et.reportName}>
                            {et.reportName}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
            {refreshStatus && (
                <>
                    <b>&nbsp;Refresh Status: </b> {refreshStatus}.
                    <br />
                    <br />
                </>
            )}
        </>
    );
}
