import React, { useState } from 'react';
import {
    Popover,
    Checkbox,
    FormGroup,
    FormControlLabel,
    IconButton,
    Tooltip,
    Box,
    Typography
} from '@mui/material';
import { MdViewColumn } from 'react-icons/md';
import { GridColDef } from '@mui/x-data-grid';
import BaseButton from '@/components/base/Button';

export default function ManageColumns({
    headers,
    visibleCols,
    setVisibleCols
}: {
    headers: GridColDef[];
    visibleCols: string[];
    setVisibleCols: React.Dispatch<React.SetStateAction<string[]>>;
}) {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const handleToggle = (field) => {
        setVisibleCols((prev) =>
            prev.includes(field) ? prev.filter((f) => f !== field) : [...prev, field]
        );
    };
    const handleOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => setAnchorEl(null);
    const handleReset = () => setVisibleCols(headers.map((h) => h.field));
    return (
        <>
            <Tooltip title="Manage Columns">
                <IconButton onClick={handleOpen} aria-label="Manage columns">
                    <MdViewColumn />
                </IconButton>
            </Tooltip>

            <Popover
                open={Boolean(anchorEl)}
                anchorEl={anchorEl}
                onClose={handleClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                transformOrigin={{ vertical: 'top', horizontal: 'left' }}
                disablePortal
                slotProps={{
                    paper: {
                        sx: {
                            p: 0,
                            maxHeight: 400,
                            width: 280,
                            display: 'flex',
                            flexDirection: 'column'
                        }
                    }
                }}
            >
                <Box sx={{ p: 1.5, borderBottom: '1px solid #eee' }}>
                    <Typography variant="h6">Manage Columns</Typography>
                </Box>
                <Box sx={{ flex: 1, overflowY: 'auto', p: 1.5 }}>
                    <FormGroup>
                        {headers.map((col) => (
                            <FormControlLabel
                                key={col.field}
                                control={
                                    <Checkbox
                                        checked={visibleCols.includes(col.field)}
                                        onChange={() => handleToggle(col.field)}
                                        disabled={
                                            col.hideable === false || col.field === 'rowTitle'
                                        }
                                    />
                                }
                                label={col.headerName}
                            />
                        ))}
                    </FormGroup>
                </Box>

                <Box
                    sx={{
                        p: 1,
                        borderTop: '1px solid #eee',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}
                >
                    {/* Select All Checkbox */}
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={visibleCols.length === headers.length}
                                onChange={(e) =>
                                    setVisibleCols(
                                        e.target.checked
                                            ? headers.map((h) => h.field)
                                            : headers
                                                  .filter(
                                                      (h) =>
                                                          h.hideable === false ||
                                                          h.field === 'rowTitle'
                                                  )
                                                  .map((h) => h.field)
                                    )
                                }
                            />
                        }
                        label="Select/Hide All"
                    />

                    {/* Reset Button */}
                    <BaseButton variant="contained" color="primary" onClick={handleReset}>
                        Reset
                    </BaseButton>
                </Box>
            </Popover>
        </>
    );
}
