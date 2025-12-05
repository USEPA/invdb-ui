import { ADMIN_TABLES, AdminTableCompType } from '@/constants/AdminTables';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import React, { useState } from 'react';

export default function AdminUpdateTable() {
    const dimTableNames: string[] = ADMIN_TABLES.map((table) => table.tablename);
    const [selectedTablename, setSelectedTablename] = useState('');
    const [selectedTableComp, setSelectedTableComp] = useState<AdminTableCompType | null>(null);
    const [loadDatatable, setLoadDatatable] = useState(false);
    const handleChange = (tablename: string) => {
        setSelectedTablename(tablename);
        const selectedTableEntry = ADMIN_TABLES.find((table) => table.tablename === tablename);

        if (selectedTableEntry) {
            // Handle the selected table
            setSelectedTableComp(() => selectedTableEntry.component);
            setLoadDatatable(true);
            // You can add more logic here, such as updating state or fetching data
        } else {
            console.error('Table not found');
            setLoadDatatable(false);
            setSelectedTableComp(null);
        }
    };
    return (
        <>
            <FormControl style={{ width: '40%', marginBottom: '20px' }}>
                <InputLabel id="report-label" style={{backgroundColor:'#FFF', marginTop:'1px'}}>Select Table</InputLabel>
                <Select labelId="event-type-label" value={selectedTablename} label="Report *">
                    <MenuItem value="">-- Select --</MenuItem>
                    {dimTableNames.map((tablename, index) => (
                        <MenuItem
                            value={tablename}
                            key={index}
                            aria-label={tablename}
                            onClick={() => handleChange(tablename)}
                            sx={{ fontSize: 12 }}
                        >
                           <span style={{fontSize:10}}> {tablename}</span>
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
            <br />
            {loadDatatable && selectedTableComp && (
                <>{React.createElement(selectedTableComp, null)}</>
            )}
        </>
    );
}
