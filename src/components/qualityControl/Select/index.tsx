import DisappearingAlert from '@/components/DisappearingAlert';
import BaseButton from '@/components/base/Button';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReport } from '@/models/IDimReport';
import { qcReportService } from '@/services/qcReportService';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {  Dispatch, SetStateAction, useState } from 'react';
import RefreshReport from '../Refresh';



export default function QcDiffReportSelect( { selectedReport, setSelectedReport }: { selectedReport: IDimReport, setSelectedReport: Dispatch<SetStateAction<IDimReport>> } ) {
    const { usecase, year } = useYearUsecase();
    const queryClient = useQueryClient();
    const [isDisabled, setDisabled] = useState(false);
    const [message, setMessage] = useState('');
    const [alertType, setAlertType] = useState('success');

    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.DIM_QC_COMP_REPORTS_LIST(usecase.id, year),
        queryFn: () => qcReportService().getQcReports(usecase.id, year)
    });
    if (isLoading) return <>Loading...</>;
    const onlineReports: IDimReport[] = data ? (data as IDimReport[]) : [];

    return (
        <>
            <FormControl fullWidth>
                <InputLabel id="event-type-label">Report Type</InputLabel>
                <Select labelId="event-type-label" value={selectedReport.reportId} label="Report Type *">
                    <MenuItem value="0">-- Select --</MenuItem>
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
            <RefreshReport selectedReport={selectedReport} />

            {message && (
                <DisappearingAlert message={message} severity={alertType} duration={6000} />
            )}
        </>
    );
}
