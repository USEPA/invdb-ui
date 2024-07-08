import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReport } from '@/models/IDimReport';
import { dimService } from '@/services/dimService';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

export default function AdminDimReport({
    reportId = 0,
    onChange
}: {
    reportId: number;
    onChange: (id: number) => void;
}) {
    const { usecase, year } = useYearUsecase();
    const { data, isLoading } = useQuery({
        queryKey: QUERY_KEY.DIM_REPORTS(usecase.id, year),
        queryFn: () => dimService().getReports(usecase.id, year)
    });
    const handleChange = (id: number) => {
        onChange(id);
    };
    if (isLoading) return <>Loading...</>;
    const dimReports: IDimReport[] = data ? (data as IDimReport[]) : [];
    return (
        <>
            <FormControl fullWidth>
                <InputLabel id="report-label">Report</InputLabel>
                <Select labelId="event-type-label" value={reportId} label="Report *">
                    <MenuItem value="0">-- Select --</MenuItem>
                    {dimReports.map((rpt, index) => (
                        <MenuItem
                            value={rpt.reportId}
                            key={index}
                            aria-label={rpt.reportId + ''}
                            onClick={() => handleChange(rpt.reportId)}
                        >
                            {rpt.reportName}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
        </>
    );
}
