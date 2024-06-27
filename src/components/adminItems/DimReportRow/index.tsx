import { QUERY_KEY } from '@/constants/QueryKey';
import { IDimReportRow } from '@/models/IDimReportRow';
import { dimService } from '@/services/dimService';
import { Box, Typography } from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import { useQuery } from '@tanstack/react-query';
import { SyntheticEvent, useEffect, useState } from 'react';

export default function AdminDimReportRow({
    reportId,
    reportRowId
}: {
    reportId: number;
    reportRowId: number;
}) {
    const { data, isLoading } = useQuery({
        queryKey: QUERY_KEY.DIM_REPORT_ROWS(reportId),
        queryFn: () => dimService().getReportRows(reportId)
    });
    const [selectedRptRow, setSelectedRptRow] = useState<IDimReportRow>();
    const [reportRows, setReportRows] = useState<IDimReportRow[]>([]);
    const getOptionLabel = (option: IDimReportRow) => {
        if (option.rowTitle) return option.rowTitle;
        if (option.rowGroup) return option.rowGroup;
        return option.rowSuperGroup;
    };
    const renderGroup = (params) => [
        <Box key={params.key} sx={{ padding: 2, bgcolor: 'background.paper' }}>
            <Typography variant="body2" color="textSecondary">
                {params.group}
            </Typography>
        </Box>,
        params.children
    ];
    const handleChange = (
        event: SyntheticEvent<Element, Event>,
        reportRow: IDimReportRow | null
    ) => {
        if (reportRow) {
            setSelectedRptRow({ ...reportRow });
        }
    };
    useEffect(() => {
        if (data && !isLoading) {
            const rptrows = data as IDimReportRow[];
            setReportRows(rptrows);
            const rptrow = rptrows.find((rr) => rr.reportRowId === reportRowId);
            if (rptrow) setSelectedRptRow({ ...rptrow });
        }
    }, [data, isLoading]);
    if (isLoading) return <>Loading...</>;
    return (
        <>
            <Box display="flex" alignItems="center">
                <Box
                    component="div"
                    sx={{
                        flex: 1,
                        border: '1px solid #ccc',
                        borderRadius: '4px',
                        padding: '18.5px 14px',
                        '& b': { fontWeight: 'bold' },
                        '& i': { fontStyle: 'italic' }
                    }}
                >
                    {selectedRptRow ? (
                        <>
                            <b>Super Group: </b>
                            {selectedRptRow.rowSuperGroup || <i>NA</i>}, <b>Group: </b>
                            {selectedRptRow.rowGroup || <i>NA</i>}, <b>Title: </b>
                            {selectedRptRow.rowTitle || <i>NA</i>}
                        </>
                    ) : (
                        <Typography variant="body2" color="textSecondary">
                            Not selected yet
                        </Typography>
                    )}
                </Box>
            </Box>
            <br />
            <Autocomplete
                id="grouped-demo"
                options={reportRows.sort((a, b) => {
                    const groupOrder = a.rowSuperGroup.localeCompare(b.rowSuperGroup);
                    if (groupOrder !== 0) return groupOrder;
                    return a.rowGroup.localeCompare(b.rowGroup);
                })}
                groupBy={(option) =>
                    `${option.rowSuperGroup} ${option.rowGroup ? '- ' + option.rowGroup : ''}`
                }
                getOptionLabel={getOptionLabel}
                renderOption={(props, option) => (
                    <Box component="li" {...props}>
                        <Typography variant="body2" color="textSecondary">
                            {option.rowGroup
                                ? `${option.rowSuperGroup ? option.rowSuperGroup + ' - ' : ''}${
                                      option.rowGroup
                                  }`
                                : option.rowSuperGroup}
                        </Typography>
                        &nbsp;
                        {option.rowTitle && (
                            <Typography variant="body1">{option.rowTitle}</Typography>
                        )}
                    </Box>
                )}
                onChange={handleChange}
                renderInput={(params) => <TextField {...params} label="Choose an option" />}
                renderGroup={renderGroup}
            />
        </>
    );
}
