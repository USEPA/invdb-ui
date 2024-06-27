import { QUERY_KEY } from '@/constants/QueryKey';
import { IDimReportRow } from '@/models/IDimReportRow';
import { dimService } from '@/services/dimService';
import Autocomplete from '@mui/material/Autocomplete';
import FormControl from '@mui/material/FormControl';
import ListSubheader from '@mui/material/ListSubheader';
import TextField from '@mui/material/TextField';
import { styled, useTheme } from '@mui/material/styles';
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
    // Styled group header
    const StyledGroupHeader = styled(ListSubheader)(({ theme }) => ({
        background: theme.palette.background.paper,
        borderTop: `1px solid ${theme.palette.divider}`
    }));

    const theme = useTheme();
    const [selectedRptRow, setSelectedRptRow] = useState<IDimReportRow | undefined>();
    const [reportRows, setReportRows] = useState<IDimReportRow[]>([]);
    const handleChange = (
        event: SyntheticEvent<Element, Event>,
        reportRow: IDimReportRow | null
    ) => {
        if (reportRow) {
            alert('report row id: ' + reportRow.reportRowId);
            setSelectedRptRow(reportRow);
        }
    };
    useEffect(() => {
        if (data) {
            setReportRows(data as IDimReportRow[]);
            setSelectedRptRow(reportRows.find((rr) => rr.reportRowId === reportRowId));
        }
    }, [data]);
    if (isLoading) return <>Loading...</>;
    return (
        <>
            {selectedRptRow && (
                <>
                    <b>Super Group: </b>
                    {selectedRptRow.rowSuperGroup ? selectedRptRow.rowSuperGroup : <i>NA</i>},{' '}
                    <b>Group: </b>
                    {selectedRptRow.rowGroup ? selectedRptRow.rowGroup : <i>NA</i>}, <b>Title: </b>
                    {selectedRptRow.rowTitle ? selectedRptRow.rowTitle : <i>NA</i>}
                </>
            )}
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
                getOptionLabel={(option) =>
                    `group: '${option.rowSuperGroup}', subgroup: '${option.rowGroup}', title: '${option.rowTitle}'`
                }
                renderOption={(props, option) => {
                    // In the dropdown, just show the title
                    return <li {...props}>{option.rowTitle}</li>;
                }}
                value={selectedRptRow}
                onChange={handleChange}
                renderInput={(params) => <TextField {...params} label="Choose an option" />}
                renderGroup={({ key, group, children }) => (
                    <>
                        <StyledGroupHeader key={key} theme={theme}>
                            {group}
                        </StyledGroupHeader>
                        <ul>{children}</ul>
                    </>
                )}
            />
        </>
    );
}
