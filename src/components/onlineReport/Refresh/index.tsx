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

import { Dispatch, SetStateAction, useState } from 'react';
import { useStore } from '@/store';


export default function RefreshReport( { selectedReport, setSelectedReport }: { selectedReport: IDimReport, setSelectedReport: Dispatch<SetStateAction<IDimReport>> }) {
    const { user } = useAuth();
    const { usecase, year } = useYearUsecase();
    const queryClient = useQueryClient();
    const [isDisabled, setDisabled] = useState(false);
    const [message, setMessage] = useState('');
    const [alertType, setAlertType] = useState('success');


    const generateQuery = useQuery({
        queryKey: QUERY_KEY.DIM_ONLINE_REPORT_REFRESH(selectedReport.reportId, user?user.userId:0),
        queryFn: () => dimService().getRefreshOnlineReport(selectedReport.reportId, user?user.userId:0 )
    });
    
    const handleClick = () => {
        if (selectedReport) {
            setDisabled(true);
            const success = generateQuery.data; //should be 'success' or 'fail'
            console.log({success});
            if (success == true){
                alert('Report data for ' + selectedReport.reportTitle + ' updated.');
                setSelectedReport(selectedReport);
                //TODO: update page data - age and table
            } else {
                alert('Error while refreshing data for report: ' + selectedReport.reportTitle);
            }
            setDisabled(false);
        } else {
            alert('Select Report Type');
        }
    };
    return (
        <>
            {selectedReport.reportId != 0 && <BaseButton style={{float:'right'}} size="small" disabled={isDisabled} onClick={handleClick}>
                Refresh Report 
                {isDisabled && <CircularProgress size={24} color="inherit" />}
                &nbsp;
            </BaseButton>
            }
        </>
    );
}
