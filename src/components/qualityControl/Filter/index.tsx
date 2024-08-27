import BaseButton from '@/components/base/Button';
import { FormControl } from '@mui/material';
import TextField from '@mui/material/TextField';
import { useState } from 'react';

export default function QcFilter( props ) {
    // console.log('filterProps', props);

    const [value, setValue] = useState(props.filterValue);

    function resetValue() {
        setValue(0.00005);
        props.applyFilter(value);
    }

    return (
        <>
            <FormControl fullWidth>
                <TextField
                    id="filterValue"
                    label="Filter Values greater than:"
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
