import DisappearingAlert from '@/components/DisappearingAlert';
import BaseButton from '@/components/base/Button';
import { QUERY_KEY } from '@/constants/QueryKey';
import { IDimReport } from '@/models/IDimReport';
import { onlineReportService } from '@/services/onlineReportService';
import { CircularProgress } from '@mui/material';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { Dispatch, SetStateAction, useEffect, useState } from 'react';

export default function OnlineRefreshReport({
    reportId,
    setSelectedReport
}: {
    reportId: number;
    setSelectedReport: Dispatch<SetStateAction<IDimReport>>;
}) {
    const queryClient = useQueryClient();
    const [inProgress, setInProgress] = useState(false);
    const [message, setMessage] = useState('');
    const [rptTitle, setRptTitle] = useState('');
    const [alertType, setAlertType] = useState('success');
    const handleInvalidateQueries = (id: number) => {
        // Invalidate queries of all tabs
        queryClient.invalidateQueries({
            queryKey: QUERY_KEY.ONLINE_REPORT_EMISSIONSMMTYR(id)
        });
        queryClient.invalidateQueries({
            queryKey: QUERY_KEY.ONLINE_REPORT_EMISSIONSCHNG(id)
        });
    };
    const { data, isLoading, refetch } = useQuery({
        queryKey: QUERY_KEY.DIM_REPORT_BY_ID(reportId),
        queryFn: () => onlineReportService().getReportById(reportId)
    });
    useEffect(() => {
        if (!isLoading && data) {
            if (data.refreshStatus === 'Ready' || data.refreshStatus === 'Error') {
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
                    setSelectedReport(newData.data);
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

    // useEffect(() => {
    //     if (inProgress) {
    //         // Set up an interval to fetch data every 2 sec (2000 milliseconds)
    //         intervalId.current = setInterval(() => {
    //             getReportById
    //                 .refetch()
    //                 .then((newData) => {
    //                     if (
    //                         newData.data.refreshStatus != 'Processing queries' &&
    //                         !refreshReport.isLoading
    //                     ) {
    //                         setInProgress(false);
    //                     }
    //                 })
    //                 .catch((error) => {
    //                     // Handle any errors from refetching data
    //                     console.error(error);
    //                 });
    //             // if (getReportById.data) {
    //             //     if (selectedReport.reportId == getReportById.data.reportId) {
    //             //         if (
    //             //             !(
    //             //                 (getReportById.data.refreshStatus == 'Ready' ||
    //             //                     getReportById.data.refreshStatus == 'Error' ||
    //             //                     getReportById.data.refreshStatus == '') &&
    //             //                 refreshReport.isLoading
    //             //             )
    //             //         ) {
    //             //             // setSelectedReport(getReportById.data); //refresh relevant components by re-setting selected report
    //             //         }
    //             //     } else {
    //             //         console.log(
    //             //             "Stale data: request and response report_id didn't match. Ignoring until next iteration. "
    //             //         );
    //             //         //do nothing
    //             //     }
    //             // }
    //         }, 2000);
    //         // Clean up the interval when the component is unmounted or when the condition changes
    //         return () => clearInterval(intervalId.current);
    //     }
    // }, [inProgress, getReportById, refreshReport.isLoading]);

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
