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


    const getReportById = useMutation({
        mutationFn: async () => {
            const resp = await dimService().getOnlineReportById(selectedReport.reportId);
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
        if (selectedReport.reportId != 0){
            // Set up an interval to fetch data every 7 sec (7000 milliseconds)
            intervalId.current = setInterval(() => {
                getReportById.mutateAsync();
                console.log('Checking reportStatus for selected report: ' + selectedReport.reportName);
                if (!!getReportById.data){
                    console.log(getReportById.data);
                    if (selectedReport.reportId == getReportById.data.reportId){
                        if (getReportById.data.refreshStatus.includes('Processing')){
                            setInProgress(true);
                        } else {
                            setInProgress(false);
                        }
                        setSelectedReport(getReportById.data);//refresh relevant components by re-setting selected report
                        selectedReport.refreshStatus=getReportById.data.refreshStatus; //for some reason, this needs to be done explicitly despite previous line, or else we might get stuck with previous value
                    } else {
                        console.log("something weird happened, pretend it didn't");
                        //do nothing
                    }
                }
            }, 7000);
            // Clean up the interval when the component is unmounted or when the condition changes
            return () => clearInterval(intervalId.current);
        }
    }, [inProgress, getReportById, getReportById.data, selectedReport, selectedReport.refreshStatus]);

    const refreshReport = useMutation({
        mutationFn: async () => {
            await dimService().getRefreshOnlineReport(selectedReport.reportId, user ? user.userId : 0);
        },
        onError: (error) => {
            console.log(error);
        }
    });

    const handleClick = () => {
        if (selectedReport) {
            selectedReport.refreshStatus = 'Processing...';
            setSelectedReport(selectedReport);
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

    return (
        <>
            {selectedReport.reportId != 0 && (
                <BaseButton
                    style={{ float: 'right' }}
                    size="small"
                    disabled={inProgress}
                    onClick={handleClick}
                >
                    {!inProgress && <span>Refresh Report</span>}
                    {inProgress && (
                        <span>
                            <CircularProgress size={24} color="inherit" />
                            &nbsp; Processing...
                        </span>
                    )}
                    &nbsp;
                </BaseButton>
            )}
        </>
    );
}
