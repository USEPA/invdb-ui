import { MenuItem, Select } from '@mui/material';
import { useState } from 'react';

const CustomSelectCell = ({ params, options, idProperty, nameProperty }) => {
    const [selectedValue, setSelectedValue] = useState(params.value);

    const handleChange = (event) => {
        const newValue = event.target.value;
        setSelectedValue(newValue);
        params.api.setEditCellValue(
            {
                id: params.id,
                field: params.field,
                value: newValue
            },
            event
        );
    };

    return (
        <Select
            value={selectedValue}
            onChange={handleChange}
            fullWidth
            variant="standard"
            size="small"
            sx={{
                '& .MuiSelect-select': { padding: '4px 8px' },
                '& .MuiOutlinedInput-notchedOutline': { border: 'none' }
            }}
        >
            {options.map((option) => (
                <MenuItem key={option[idProperty]} value={option[idProperty]}>
                    {option[nameProperty]}
                </MenuItem>
            ))}
        </Select>
    );
};

export default CustomSelectCell;
