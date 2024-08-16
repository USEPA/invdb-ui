import DisappearingAlert from '@/components/DisappearingAlert';
import BaseButton from '@/components/base/Button';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReport } from '@/models/IDimReport';
import { qcReportService } from '@/services/qcReportService';
import { CircularProgress, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';




export default function QcRefreshReport( { selectedReport }: { selectedReport: IDimReport } ) {
    const { user } = useAuth();
    const [isDisabled, setDisabled] = useState(false);
    const reportType=2;

    const generateQuery = useQuery({
        queryKey: QUERY_KEY.DIM_QC_COMP_REPORT_REFRESH(selectedReport.reportId, reportType, user?user.userId:0),
        queryFn: () => qcReportService().getRefreshQcReport(selectedReport.reportId, reportType, user?user.userId:0)
    });
    
    const handleClick = () => {
        console.log("Clicking Refresh Report");
        if (selectedReport) {
            setDisabled(true);
            const success = generateQuery.data; //should be 'success' or 'fail'
            console.log({success});
            // if (success == true){
            //     alert('Report data for ' + selectedReport.reportTitle + ' updated.');
            //     //YODO: update page data - age and table
            // } else {
            //     alert('Error while refreshing data for report: ' + selectedReport.reportTitle);
            // }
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
