import DisappearingAlert from '@/components/DisappearingAlert';
import BaseButton from '@/components/base/Button';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReport } from '@/models/IDimReport';
import { dimService } from '@/services/dimService';
import { CircularProgress, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';



export default function QcDiffReportSelect( props ) {
    const { usecase, year } = useYearUsecase();
    const queryClient = useQueryClient();
    const [isDisabled, setDisabled] = useState(false);
    const [message, setMessage] = useState('');
    const [alertType, setAlertType] = useState('success');

    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.DIM_QC_COMP_REPORTS_LIST(usecase.id, year),
        queryFn: () => dimService().getQcReports(usecase.id, year)
    });
    if (isLoading) return <>Loading...</>;
    const onlineReports: IDimReport[] = data ? (data as IDimReport[]) : [];
    const handleClick = () => {
        // if (props.selectedReport) {
        //     setDisabled(true);
        //     const genreateQuery = useQuery({
        //         queryKey: QUERY_KEY.DIM_QC_COMP_REPORT_GENERATE(props.selectedReport.reportId),
        //         queryFn: () => dimService().getGenerateQcReport(props.selectedReport.reportId)
        //     });
        //     const success = genreateQuery.data; //should be 'success' or 'fail'
        //     console.log("poertGen call: "+success);
        //     //update page data - age and table
        //     setDisabled(false);
        // } else {
        //     alert('Select Report Type');
        // }
    };
    return (
        <>
            <FormControl fullWidth>
                <InputLabel id="event-type-label">Report Type</InputLabel>
                <Select labelId="event-type-label" value={props.selectedReport.reportId} label="Report Type *">
                    <MenuItem value="0">-- Select --</MenuItem>
                    {onlineReports.map((et, index) => (
                        <MenuItem
                            value={et.reportId}
                            key={index}
                            aria-label={et.reportName}
                            onClick={() => {
                                props.setSelectedReport(et);
                            }}
                        >
                            {et.reportName}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
            <br />
            {props.selectedReport.reportId != 0 && <BaseButton size="small" disabled={isDisabled} onClick={handleClick}>
                Generate Report
                {isDisabled && <CircularProgress size={24} color="inherit" />}
            </BaseButton>
            }
            {message && (
                <DisappearingAlert message={message} severity={alertType} duration={6000} />
            )}
        </>
    );
}
