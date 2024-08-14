import DisappearingAlert from '@/components/DisappearingAlert';
import BaseButton from '@/components/base/Button';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReport } from '@/models/IDimReport';
import { qcReportService } from '@/services/qcReportService';
import { CircularProgress, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';




export default function QcRefreshReport( props ) {

    const generateQuery = useQuery({
        queryKey: QUERY_KEY.DIM_QC_COMP_REPORT_REFRESH(7,2,10),
        queryFn: () => qcReportService().getRefreshQcReport(7,2,10)
    });
    
    const handleClick = () => {
        const success = generateQuery.data;
        console.log(success);
    };

    return (
        <>
            {<BaseButton size="small" onClick={handleClick}>
                Refresh Report
            </BaseButton>}
        </>
    );
}
