import DisappearingAlert from '@/components/DisappearingAlert';
import BaseButton from '@/components/base/Button';
import { AlertType } from '@/constants/AlertType';
import { QUERY_KEY } from '@/constants/QueryKey';
import { IDimReport } from '@/models/IDimReport';
import { onlineReportService } from '@/services/onlineReportService';
import { CircularProgress } from '@mui/material';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { Dispatch, SetStateAction, useEffect, useState } from 'react';

export default function OnlineRefreshReport({
    reportId,
    selectedReport,
    setSelectedReport
}: {
    reportId: number;
    selectedReport: IDimReport;
    setSelectedReport: Dispatch<SetStateAction<IDimReport>>;
}) {
    const queryClient = useQueryClient();
    const [inProgress, setInProgress] = useState(false);
    const [message, setMessage] = useState('');
    const [rptTitle, setRptTitle] = useState('');
    const [alertType, setAlertType] = useState<AlertType>('success');
    const handleInvalidateQueries = (id: number) => {
        // Invalidate queries of all tabs
        const queryKeys = [
            QUERY_KEY.ONLINE_REPORT_EMISSIONSMMTYR(id),
            QUERY_KEY.ONLINE_REPORT_EMISSIONSCHNG(id),
            QUERY_KEY.ONLINE_REPORT_EMISSIONSKTYR(id)
        ];
        queryKeys.forEach((key) => {
            queryClient.invalidateQueries({ queryKey: key });
        });
    };
    const { data, isLoading, refetch } = useQuery({
        queryKey: QUERY_KEY.DIM_REPORT_BY_ID(reportId),
        queryFn: () => onlineReportService().getReportById(reportId)
    });
    useEffect(() => {
        if (!isLoading && data) {
            if (
                data.refreshStatus === 'Ready' ||
                data.refreshStatus === 'Error' ||
                data.refreshStatus === null
            ) {
                setInProgress(false);
            } else {
                setInProgress(true);
            }
        }
    }, [data, isLoading]);
    const refreshReport = useMutation({
        mutationFn: async () => {
            const refreshedReport = await onlineReportService().refreshReport(reportId);
            setRptTitle(refreshedReport.reportTitle);
            return refreshedReport;
        },
        onSuccess: (refreshedReport) => {
            if (refreshedReport.refreshStatus == 'Ready') {
                refetch().then((newData) => {
                    const rptData = newData.data;
                    setSelectedReport({
                        ...selectedReport,
                        refreshStatus: rptData.refreshStatus,
                        reportRefreshDate: rptData.reportRefreshDate
                    });
                });
                handleInvalidateQueries(refreshedReport.reportId);
                setAlertType('success');
                setMessage('Report "' + refreshedReport.reportTitle + '" refreshed successfully.');
            } else {
                setAlertType('error');
                setMessage('Error refreshing report: "' + refreshedReport.reportTitle + "'");
            }
        },
        onError: (error) => {
            setAlertType('error');
            setMessage('Error refreshing one or more report(s) ');
            console.log(error);
        },
        onSettled: () => {
            setInProgress(false);
        }
    });

    const handleClick = () => {
        if (reportId) {
            setInProgress(true);
            setMessage('');
            refreshReport.mutate();
        } else {
            alert('Select Report');
        }
    };

    return (
        <>
            <BaseButton
                style={{ float: 'left' }}
                variant="contained"
                color="primary"
                startIcon={inProgress ? <CircularProgress size={24} /> : null}
                disabled={inProgress}
                onClick={handleClick}
            >
                {inProgress ? 'Generating Report...' : 'Refresh Report'}
            </BaseButton>

            {message && (
                <DisappearingAlert
                    key={rptTitle}
                    message={message}
                    severity={alertType}
                    duration={3000}
                />
            )}
        </>
    );
}
