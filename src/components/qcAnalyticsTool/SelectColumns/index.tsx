import { QC_ANALYTICS_TOOL_COLUMNS } from '@/constants/QcAnalyticsToolColumns';
import { IQcAnalyticsForm } from '@/models/IQcAnalyticsForm';
import Grid from '@mui/material/Grid2';
import { Box, ListItem, ListItemButton, ListItemIcon, ListSubheader } from '@mui/material';
import List from '@mui/material/List';
import ListItemText from '@mui/material/ListItemText';
import Checkbox from '@mui/material/Checkbox';
import { useEffect, useState } from 'react';
import QcToggleButton from '../QcToggleButton';
import { useMutation } from '@tanstack/react-query';
import { qualityAnalyticsService } from '@/services/qualityAnalyticsService';
import GHG_OPTIONS from '@/constants/QcAnalyticsToolGhgOpts';

export default function QcAnalyticSelectColumns({
    // isActiveStep,
    stepIndex,
    setQcAnalyticsForm,
    registerCustomNextLogic
}: {
    // isActiveStep: boolean;
    stepIndex: number;
    setQcAnalyticsForm: (
        form: IQcAnalyticsForm | ((form: IQcAnalyticsForm) => IQcAnalyticsForm)
    ) => void;
    registerCustomNextLogic: (logic, index) => void;
}) {
    const [columns, setColumns] = useState(QC_ANALYTICS_TOOL_COLUMNS);
    const [ghgOption, setGhgOption] = useState('GHG Category');
    const handleToggle = (value) => (event) => {
        const isSelected = event.target.checked;
        setColumns(
            columns.map((column) => {
                if (column.name === value.name) {
                    return { ...column, selected: isSelected };
                }
                return column;
            })
        );
    };
    const handleGhgToggleChange = (event: React.MouseEvent<HTMLElement>, newOpt: string) => {
        setGhgOption(newOpt);
    };
    useEffect(() => {
        // we have to redefine function with new values otherwise we will see
        // stale values for i.e., the values it held when it was
        // initially registered. So on any change we redefine function and re-register it.
        const updateColumns = () => {
            const selections = columns
                .filter((column) => column.selected)
                .map((column) => column.name);
            const ghgOpt = GHG_OPTIONS.find((opt) => opt.label === ghgOption);
            setQcAnalyticsForm((currentForm) => {
                const updatedForm = {
                    ...currentForm,
                    columns: [...selections],
                    ghgOption: ghgOpt ? ghgOpt.name : GHG_OPTIONS[0].name
                };
                generateTable.mutate(updatedForm);
                return updatedForm;
            });
            return true;
        };
        registerCustomNextLogic(updateColumns, stepIndex);
    }, [columns, ghgOption]);
    const generateTable = useMutation({
        mutationFn: async (inputForm: IQcAnalyticsForm) => {
            const form = {
                baselineYearLayerKey: inputForm.baselineYearLayerKey,
                baselinePkgAttachmentId: inputForm.baselinePkgAttachmentId,
                baselineObjName: inputForm.baselineObjName,
                isRecalculations: inputForm.metricsForm.isRecalculations,
                comparatorYearLayerKey: inputForm.metricsForm.comparatorYearLayerKey,
                compartorPkgAttachmentId: inputForm.metricsForm.comparatorPkgAttachmentId,
                comparatorObjName: inputForm.metricsForm.comparatorObjName,
                recalcParameter: inputForm.metricsForm.parameter,
                recalcThreshold: inputForm.metricsForm.threshold,
                recalcYears: inputForm.metricsForm.recalcYearsSelected,
                isTimeseriesOutlier: inputForm.metricsForm.isTimeSeriersOutliers,
                tsYearsSelected: inputForm.metricsForm.tsYearsSelected,
                categories: inputForm.categories,
                filterJson: inputForm.filterJson,
                columns: inputForm.columns,
                ghgOption: inputForm.ghgOption
            };
            qualityAnalyticsService().generateTable(form);
        },
        onSuccess: () => {
            console.log('success');
        },
        onError: (error) => {
            console.log(error);
        },
        onSettled: () => {
            // setDisabled(false);
        }
    });
    return (
        <>
            <Grid container spacing={2}>
                <Grid size={{ xs: 4 }}>
                    <Box style={{ maxHeight: 400, overflowY: 'auto', maxWidth: '90%' }}>
                        <List
                            sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}
                            component="nav"
                            aria-labelledby="nested-list-subheader"
                            subheader={
                                <ListSubheader component="div" id="nested-list-subheader">
                                    Column Select
                                </ListSubheader>
                            }
                        >
                            {columns.map((item) => {
                                const labelId = `checkbox-list-label-${item.name}`;
                                return (
                                    <ListItem key={item.name} disablePadding>
                                        <ListItemButton onClick={handleToggle(item)} dense>
                                            <ListItemIcon>
                                                <Checkbox
                                                    edge="start"
                                                    checked={item.selected}
                                                    tabIndex={-1}
                                                    disabled={item.readonly}
                                                    disableRipple
                                                    inputProps={{ 'aria-labelledby': labelId }}
                                                />
                                            </ListItemIcon>
                                            <ListItemText id={labelId} primary={item.label} />
                                        </ListItemButton>
                                    </ListItem>
                                );
                            })}
                        </List>
                    </Box>
                </Grid>
                <Grid size={{ xs: 8 }}>
                    <span>
                        GHG category or GHG filtering is always included, please select one.
                    </span>
                    <br />
                    <br />
                    <QcToggleButton
                        initialAlignment={ghgOption}
                        onToggled={handleGhgToggleChange}
                        options="GHG Category,GHG"
                    />
                </Grid>
            </Grid>
        </>
    );
}
