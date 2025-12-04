import DisappearingAlert from '@/components/DisappearingAlert';
import { AlertType } from '@/constants/AlertType';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReport } from '@/models/IDimReport';
import { qcReportService } from '@/services/qcReportService';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { Dispatch, SetStateAction, useState } from 'react';
import RefreshReport from '../Refresh';

export default function QcDiffReportSelect({
    selectedReport,
    setSelectedReport
}: {
    selectedReport: IDimReport;
    setSelectedReport: Dispatch<SetStateAction<IDimReport>>;
}) {
    const { usecase, year } = useYearUsecase();
    const [message, setMessage] = useState('');
    const [alertType, setAlertType] = useState<AlertType>('success');

    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.QC_COMP_REPORT_LIST(usecase.id, year),
        queryFn: () => qcReportService().getQcReports(usecase.id, year)
    });
    if (isLoading) return <>Loading...</>;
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

    return (
        <>
            <FormControl fullWidth>
                <InputLabel id="event-type-label">QC Topic</InputLabel>
                <Select
                    labelId="event-type-label"
                    value={selectedReport.reportId}
                    label="Report Type *"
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
