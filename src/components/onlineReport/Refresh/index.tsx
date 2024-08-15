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

import { Dispatch, SetStateAction, useRef, useState } from 'react';
import { useStore } from '@/store';
import OnlineReportErrorLog from '../ErrorLog';

export default function RefreshReport({
    selectedReport,
    setSelectedReport
}: {
    selectedReport: IDimReport;
    setSelectedReport: Dispatch<SetStateAction<IDimReport>>;
}) {
    const [isErrorDialogOpen, setErrorDialogOpen] = useState(false);
    const errorLogDimReport = useRef<IDimReport>();
    
    const queryClient = useQueryClient();
    const { user } = useAuth();
    var [isDisabled, setIsDisabled] = useState(false);
    if (!selectedReport.refreshStatus) {
        selectedReport.refreshStatus = 'New';
    } else {
        isDisabled = selectedReport.refreshStatus.toLowerCase() === 'processing';
    }

    const refreshReport = useMutation({
        mutationFn: async () => {
            const resp = await dimService().getRefreshOnlineReport(selectedReport.reportId, user ? user.userId : 0);
            setIsDisabled(false);
            return resp;
        },
        onError: (error) => {
            console.log(error);
            setIsDisabled(false);
        },
        onSettled: () => {
            queryClient.invalidateQueries({
                queryKey: QUERY_KEY.DIM_ONLINE_REPORT_REFRESH(
                    selectedReport.reportId,
                    user ? user.userId : 0
                )
            });
        }
    });

    const handleClick = () => {
        isDisabled = true;
        refreshReport.mutate();
        console.log(refreshReport.variables);

        // setSelectedReport(refreshReport.data);
        console.log(selectedReport);
        if (selectedReport) {
            if (selectedReport.refreshStatus.toLowerCase() != 'error') {
                alert('Report data for ' + selectedReport.reportTitle + ' updated.');
                //TODO: update/refresh page data - age and table
            } else {
                handleViewError(selectedReport);
                alert('Error refreshing data for report: ' + selectedReport.reportTitle);
            }
            setIsDisabled(isDisabled && selectedReport.refreshStatus.toLowerCase() === 'processing');
        } else {
            alert('Select Report');
        }
    };

    const handleViewError = (DimReport: IDimReport) => {
        errorLogDimReport.current = DimReport;
        setErrorDialogOpen(true);
    };

    return (
        <>
            {selectedReport.reportId != 0 && (
                <BaseButton
                    style={{ float: 'right' }}
                    size="small"
                    disabled={isDisabled}
                    onClick={handleClick}
                >
                    {!isDisabled && <span>Refresh Report</span>}
                    {isDisabled && (
                        <span>
                            Processing...
                            <CircularProgress size={24} color="inherit" />
                        </span>
                    )}
                    &nbsp;
                </BaseButton>
            )}
            {isErrorDialogOpen && errorLogDimReport.current && (
                <OnlineReportErrorLog
                    report={errorLogDimReport.current}
                    open={isErrorDialogOpen}
                    onClose={() => setErrorDialogOpen(false)}
                />
            )}
        </>
    );
}
