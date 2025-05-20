import DisappearingAlert from '@/components/DisappearingAlert';
import BaseButton from '@/components/base/Button';
import { AlertType } from '@/constants/AlertType';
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
    const [isDisabled, setDisabled] = useState(true);
    const [message, setMessage] = useState('');
    const [alertType, setAlertType] = useState<AlertType>('success');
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

    const { isLoading: isCreatingReport } = createReport;

    if (isLoading) return <>Loading...</>;
    const excelReports: IExcelReport[] = data ? (data as IExcelReport[]) : [];
    const handleClick = () => {
        if (excelReport && excelReport.id !== 0) {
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
                <Select
                    labelId="event-type-label"
                    value={excelReport.id}
                    label="Event Type *"
                    onChange={(e) => {
                        const selectedReport = excelReports.find((et) => et.id === e.target.value);
                        setExcelReport(selectedReport || { filename: '', id: 0, reportName: '' });
                        setDisabled(!selectedReport);
                    }}
                >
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
            <BaseButton
                size="small"
                disabled={isDisabled || isCreatingReport}
                onClick={handleClick}
            >
                Upload
                {isCreatingReport && <CircularProgress size={24} color="inherit" />}
            </BaseButton>
            {message && (
                <DisappearingAlert message={message} severity={alertType} duration={6000} />
            )}
        </>
    );
}
