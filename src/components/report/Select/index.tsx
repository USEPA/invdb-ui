import DisappearingAlert from '@/components/DisappearingAlert';
import BaseButton from '@/components/base/Button';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IExcelReport } from '@/models/IExcelReport';
import { dimService } from '@/services/dimService';
import { reportService } from '@/services/reportService';
import { CircularProgress, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

export default function ReportSelect() {
    const { usecase, year } = useYearUsecase();
    const queryClient = useQueryClient();
    const [isDisabled, setDisabled] = useState(false);
    const [message, setMessage] = useState('');
    const [alertType, setAlertType] = useState('success');
    const [excelReport, setExcelReport] = useState<IExcelReport>({
        filename: '',
        id: 0,
        reportName: ''
    });
    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.DIM_EXCEL_REPORT(usecase.id, year),
        queryFn: () => dimService().getExcelReport(usecase.id, year)
    });
    const createReport = useMutation({
        mutationFn: async () => reportService().createFromExcel(usecase.id, year, excelReport),
        onSuccess: () => {
            setDisabled(false);
            setMessage('Create report from excel successful');
            setAlertType('success');
        },
        onError: (error) => {
            console.log(error);
            setDisabled(false);
            setMessage('Create report from excel errored');
            setAlertType('error');
        },
        onSettled: () => {
            queryClient.invalidateQueries({
                queryKey: QUERY_KEY.REPORTS(usecase.id, year)
            });
        }
    });
    if (isLoading) return <>Loading...</>;
    const excelReports: IExcelReport[] = data ? (data as IExcelReport[]) : [];
    const handleClick = () => {
        if (excelReport) {
            setDisabled(true);
            createReport.reset();
            createReport.mutate();
        } else {
            alert('Select Event Type');
        }
    };
    return (
        <>
            <FormControl fullWidth>
                <InputLabel id="event-type-label">Event Type</InputLabel>
                <Select labelId="event-type-label" value={excelReport.id} label="Event Type *">
                    <MenuItem value="0">-- Select --</MenuItem>
                    {excelReports.map((et, index) => (
                        <MenuItem
                            value={et.id}
                            key={index}
                            aria-label={et.reportName}
                            onClick={() => setExcelReport(et)}
                        >
                            {et.reportName}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
            <br />
            <br />
            <BaseButton size="small" disabled={isDisabled} onClick={handleClick}>
                Upload
                {isDisabled && <CircularProgress size={24} color="inherit" />}
            </BaseButton>
            {message && (
                <DisappearingAlert message={message} severity={alertType} duration={6000} />
            )}
        </>
    );
}
