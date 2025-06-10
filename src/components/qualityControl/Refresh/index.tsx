import DisappearingAlert from '@/components/DisappearingAlert';
import BaseButton from '@/components/base/Button';
import { AlertType } from '@/constants/AlertType';
import { useAuth } from '@/context/AuthContext';
import { IDimReport } from '@/models/IDimReport';
import { qcReportService } from '@/services/qcReportService';
import { CircularProgress } from '@mui/material';
import { useMutation } from '@tanstack/react-query';
import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';

export default function QcRefreshReport({
    selectedReport,
    setSelectedReport
}: {
    selectedReport: IDimReport;
    setSelectedReport: Dispatch<SetStateAction<IDimReport>>;
}) {
    const intervalId = useRef<NodeJS.Timeout>();
    const { user } = useAuth();
    const [inProgress, setInProgress] = useState(false);
    const [message, setMessage] = useState('');
    const [alertType, setAlertType] = useState<AlertType>('success');
    const [error, setError] = useState(null);

    const refreshReport = useMutation({
        mutationFn: async () => {
            const reportTitle = selectedReport.reportTitle;
            setInProgress(true);
            setError(null);
            setMessage('');
            setSelectedReport((prevReport) => ({
                ...prevReport,
                refreshStatus: 'Processing..'
            }));
            const refreshedReport = await qcReportService().getRefreshQcReport(
                selectedReport.reportId,
                user ? user.userId : 0
            );
            if (refreshedReport.refreshStatus !== 'Error') {
                setInProgress(false);
                setAlertType('success');
                setMessage('Report "' + reportTitle + '" refreshed successfully.');
            } else {
                setInProgress(false);
                setAlertType('error');
                setMessage('Error refreshing report: "' + reportTitle + '"');
            }

            setSelectedReport({
                ...refreshedReport
            });
        },
        onError: (error: any) => {
            setInProgress(false);
            setAlertType('error');
            setMessage('Error refreshing report : "' + selectedReport.reportTitle + '"');
            setError(error.response.data);
        }
    });

    const handleClick = () => {
        if (selectedReport) {
            refreshReport.mutateAsync();
        } else {
            alert('Select Report');
        }
    };

    // useEffect(() => {
    //     if (!!selectedReport.refreshStatus && selectedReport.refreshStatus.includes('Processing')) {
    //         setInProgress(true);
    //     } else {
    //         setInProgress(false);
    //     }
    // }, [selectedReport, selectedReport.refreshStatus, refreshReport]);

    const getReportById = useMutation({
        mutationFn: async () => {
            const resp = await qcReportService().getByReportId(selectedReport.reportId);
            return resp;
        },
        onError: (error: any) => {
            setMessage('Error fetching report data: "' + selectedReport.reportId + '"');
            setError(error.response.data);
        }
    });

    useEffect(() => {
        if (selectedReport.reportId != 0) {
            // Set up an interval to fetch data every 2 sec (2000 milliseconds)
            intervalId.current = setInterval(() => {
                getReportById.mutate();
                if (getReportById.data) {
                    if (selectedReport.reportId == getReportById.data.reportId) {
                        const isRefreshStatusValid = ['Ready', 'Error', ''].includes(
                            getReportById.data.refreshStatus
                        );
                        if (!isRefreshStatusValid || !refreshReport.isLoading) {
                            setSelectedReport({
                                ...getReportById.data
                            }); //refresh relevant components by re-setting selected report
                        }
                    } else {
                        console.log(
                            "Stale data: request and response report_id didn't match. Ignoring until next iteration."
                        );
                    }
                }
            }, 300000);
            // Clean up the interval when the component is unmounted or when the condition changes
            return () => clearInterval(intervalId.current);
        }
    }, [
        inProgress,
        getReportById,
        getReportById.data,
        selectedReport,
        selectedReport.refreshStatus,
        refreshReport,
        refreshReport.isLoading
    ]);

    return (
        <>
            {selectedReport.reportId != 0 && (
                <>
                    <b>&nbsp;Refresh Status: </b> {selectedReport.refreshStatus}.
                    <BaseButton
                        style={{ float: 'right' }}
                        size="small"
                        disabled={inProgress}
                        onClick={handleClick}
                    >
                        {!inProgress && <span>Refresh Report</span>}
                        {inProgress && (
                            <span>
                                <CircularProgress
                                    size={24}
                                    color="inherit"
                                    style={{ verticalAlign: 'bottom' }}
                                />
                                &nbsp; Generating Report
                            </span>
                        )}
                        &nbsp;
                    </BaseButton>
                </>
            )}
            {message && (
                <DisappearingAlert
                    message={message}
                    severity={alertType}
                    duration={6000}
                    error={error}
                    onClose={() => {
                        setMessage('');
                        setError(null);
                    }}
                />
            )}
        </>
    );
}
