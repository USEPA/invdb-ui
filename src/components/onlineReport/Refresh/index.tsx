import DisappearingAlert from '@/components/DisappearingAlert';
import BaseButton from '@/components/base/Button';
import { LocalStorage } from '@/models/LocalStorage';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReport } from '@/models/IDimReport';
import { dimService } from '@/services/dimService';
import { CircularProgress, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/context/AuthContext';

import { Component, Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';

export default function RefreshReport({
    selectedReport,
    setSelectedReport
}: {
    selectedReport: IDimReport;
    setSelectedReport: Dispatch<SetStateAction<IDimReport>>;
}) {
    const intervalId = useRef<NodeJS.Timeout>();
    const queryClient = useQueryClient();
    const { user } = useAuth();
    const [inProgress, setInProgress] = useState(false);
    const [message, setMessage] = useState('');
    const [alertType, setAlertType] = useState('success');

    const refreshReport = useMutation({
        mutationFn: async () => {
            setInProgress(true);
            selectedReport.refreshStatus = 'Processing..';
            var reportName = selectedReport.reportName;
            await dimService().getRefreshOnlineReport(
                selectedReport.reportId,
                user ? user.userId : 0
            );
            setMessage('Report ' + reportName + ' refreshed successfully.');
        },
        onError: (error) => {
            setAlertType('error');
            setMessage('Error refreshing report: ' + selectedReport.reportName);
            console.log(error);
        }
    });

    const handleClick = () => {
        if (selectedReport) {
            refreshReport.mutateAsync();
        } else {
            alert('Select Report');
        }
    };

    useEffect(() => {
        if (selectedReport.refreshStatus.includes('Processing')) {
            setInProgress(true);
        } else {
            setInProgress(false);
        }
    }, [selectedReport, selectedReport.refreshStatus]);

    const getReportById = useMutation({
        mutationFn: async () => {
            const resp = await dimService().getOnlineReportById(selectedReport.reportId);
            // console.log(resp);
            return resp;
        },
        onError: (error) => {
            console.log(error);
        },
        onSettled: () => {
            queryClient.invalidateQueries({
                queryKey: QUERY_KEY.DIM_ONLINE_REPORT_BY_ID(selectedReport.reportId)
            });
        }
    });

    useEffect(() => {
        if (selectedReport.reportId != 0) {
            // Set up an interval to fetch data every 2 sec (2000 milliseconds)
            intervalId.current = setInterval(() => {
                // console.log('Checking reportStatus for selected report: ' + selectedReport.reportName);
                getReportById.mutateAsync();
                // console.log('waiting for data');
                if (!!getReportById.data) {
                    // console.log(getReportById.data);
                    if (selectedReport.reportId == getReportById.data.reportId) {
                        // if (getReportById.data.refreshStatus.includes('Processing')){
                        //     setInProgress(true);
                        // } else {
                        //     setInProgress(false);
                        // }
                        if (!(getReportById.data.refreshStatus == 'Ready' && refreshReport.isLoading)) {
                            setSelectedReport(getReportById.data); //refresh relevant components by re-setting selected report
                            selectedReport.refreshStatus=getReportById.data.refreshStatus; //for some reason, this needs to be done explicitly despite previous line, or else we might get stuck with previous value
                        }
                    } else {
                        console.log(
                            "Stale data: request and response report_id didn't match. Ignoring until next iteration. "
                        );
                        //do nothing
                    }
                }
            }, 2000);
            // Clean up the interval when the component is unmounted or when the condition changes
            return () => clearInterval(intervalId.current);
        }
    }, [
        inProgress,
        getReportById,
        getReportById.data,
        selectedReport,
        selectedReport.refreshStatus,
        refreshReport
    ]);

    return (
        <>
            {selectedReport.reportId != 0 && (
                <p>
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
                </p>
            )}
            {message && (
                <DisappearingAlert message={message} severity={alertType} duration={6000} />
            )}
        </>
    );
}
