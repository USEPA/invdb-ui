import DisappearingAlert from '@/components/DisappearingAlert';
import BaseButton from '@/components/base/Button';
import OutlinedInput from '@mui/material/OutlinedInput';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReport } from '@/models/IDimReport';
import { dimService } from '@/services/dimService';
import { CircularProgress, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import TextField from '@mui/material/TextField';



export default function QcFilter( props ) {

    console.log(props);

    return (
        <>
            <FormControl fullWidth>
                <TextField
                    id="filterValue"
                    label="Filter Value"
                    variant="outlined"
                    fullWidth
                    value={props.filterValue}
                    onChange={(e) => props.setFilterValue(e.target.value)}
                />
            </FormControl>
            <br />
            <BaseButton size="small" >
                Apply filter
            </BaseButton>
        </>
    );
}
