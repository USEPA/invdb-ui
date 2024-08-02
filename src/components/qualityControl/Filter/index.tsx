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
    console.log('filterProps', props);

    const [value,setValue] = useState(props.filterValue);

    function resetValue() {
        setValue(0.00005);
        props.applyFilter(value);
    }

    return (
        <>
            <FormControl fullWidth>
                <TextField
                    id="filterValue"
                    label="Filter Value"
                    variant="standard"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    size='small'
                />
            </FormControl>
            <br />
            <BaseButton size="small" onClick={()=> props.applyFilter(value)}>
                Apply filter
            </BaseButton>
            <BaseButton size="small" onClick={()=> props.applyFilter(0)}>
                Show All
            </BaseButton>
            <BaseButton size="small" onClick={()=> resetValue()}>
                Reset Default
            </BaseButton>
        </>
    );
}
