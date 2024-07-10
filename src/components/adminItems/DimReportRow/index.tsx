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
    reportRowId,
    onChange
}: {
    reportId: number;
    reportRowId: number;
    onChange: (reportRow: IDimReportRow) => void;
}) {
    const { data, isLoading } = useQuery({
        queryKey: QUERY_KEY.DIM_ONLINE_REPORT_ROWS(reportId),
        queryFn: () => dimService().getReportRows(reportId)
    });
    const [selectedRptRow, setSelectedRptRow] = useState<IDimReportRow>();
    const [reportRows, setReportRows] = useState<IDimReportRow[]>([]);
    const getOptionLabel = (option: IDimReportRow) => {
        if (option.rowTitle) return option.rowTitle;
        if (option.rowSubgroup) return option.rowSubgroup;
        return option.rowGroup;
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
            onChange(reportRow);
        }
    };
    useEffect(() => {
        if (!isLoading) {
            const rptrows = data ? (data as IDimReportRow[]) : [];
            setReportRows(rptrows);
            console.log('reportRowId: ' + reportRowId);
            const rptrow = rptrows.find((rr) => rr.reportRowId === reportRowId);
            if (rptrow) {
                setSelectedRptRow({ ...rptrow });
            }
            // else {
            //     setSelectedRptRow(undefined);
            // }
        }
    }, [data, isLoading]);
    if (isLoading) return <>Loading...</>;
    return (
        <>
            <Autocomplete
                id="grouped-demo"
                options={reportRows.sort((a, b) => {
                    const groupOrder = a.rowGroup.localeCompare(b.rowGroup);
                    if (groupOrder !== 0) return groupOrder;
                    return a.rowSubgroup.localeCompare(b.rowSubgroup);
                })}
                groupBy={(option) =>
                    `${option.rowGroup} ${option.rowSubgroup ? ' / ' + option.rowSubgroup : ''}`
                }
                getOptionLabel={getOptionLabel}
                renderOption={(props, option) => (
                    <Box component="li" {...props}>
                        <Typography variant="body2" color="textSecondary">
                            {option.rowSubgroup
                                ? `${option.rowGroup ? option.rowGroup + ' / ' : ''}${
                                      option.rowSubgroup
                                  }`
                                : option.rowGroup}{' '}
                            /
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
            <br />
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
                            <b>Row Title: </b>
                            {selectedRptRow.rowGroup}
                            {selectedRptRow.rowSubgroup
                                ? (selectedRptRow.rowGroup ? ' / ' : '') +
                                  selectedRptRow.rowSubgroup
                                : selectedRptRow.rowSubgroup}
                            {selectedRptRow.rowTitle
                                ? (selectedRptRow.rowGroup || selectedRptRow.rowSubgroup
                                      ? ' / '
                                      : '') + selectedRptRow.rowTitle
                                : selectedRptRow.rowTitle}
                            <br />
                            <b>Query Formula: </b>
                            {selectedRptRow.queryFormula}
                            <br />
                            <b>Query Parameters: </b>
                            <ul style={{ marginTop: '0em' }}>
                                {Object.entries(selectedRptRow.queryFormulaParameters).map(
                                    ([key, value]) => (
                                        <li key={key}>
                                            <i>{key}:</i> {value}
                                        </li>
                                    )
                                )}
                            </ul>
                        </>
                    ) : (
                        <Typography variant="body2" color="textSecondary">
                            Not selected yet
                        </Typography>
                    )}
                </Box>
            </Box>
        </>
    );
}
