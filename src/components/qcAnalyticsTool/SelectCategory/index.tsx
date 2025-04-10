import { QUERY_KEY } from '@/constants/QueryKey';
import { IQcAnalyticsForm } from '@/models/IQcAnalyticsForm';
import { ISelection } from '@/models/ISelection';
import { qualityAnalyticsService } from '@/services/qualityAnalyticsService';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import List from '@mui/material/List';
import ListItemText from '@mui/material/ListItemText';
import Checkbox from '@mui/material/Checkbox';
import { Box, ListItem, ListItemButton, ListItemIcon, ListSubheader } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { MdClearAll } from 'react-icons/md';
import BaseButton from '@/components/base/Button';
import { handleSelection } from './handleSelection';

export default function QcAnalyticSelectCategory({
    // isActiveStep,
    stepIndex,
    qcAnalyticsForm,
    setQcAnalyticsForm,
    registerCustomNextLogic
}: {
    //isActiveStep: boolean;
    stepIndex: number;
    qcAnalyticsForm: IQcAnalyticsForm;
    setQcAnalyticsForm: (
        form: IQcAnalyticsForm | ((form: IQcAnalyticsForm) => IQcAnalyticsForm)
    ) => void;
    registerCustomNextLogic: (logic, index) => void;
}) {
    const [loading, setLoading] = useState(true);
    const [sectors, setSectors] = useState<ISelection[]>([]);
    const [subsectors, setSubsectors] = useState<ISelection[]>([]);
    const [categories, setCategories] = useState<ISelection[]>([]);
    const loadCategory = useQuery({
        queryKey: QUERY_KEY.QC_ANALYTICS_CATEGORY(),
        queryFn: () =>
            qualityAnalyticsService().getCategories(
                qcAnalyticsForm.baselinePkgAttachmentId,
                qcAnalyticsForm.baselineObjName
            ),
        enabled: false
    });
    useEffect(() => {
        if (
            qcAnalyticsForm.baselinePkgAttachmentId != undefined &&
            qcAnalyticsForm.baselinePkgAttachmentId >= 0
        )
            loadCategory.refetch();
    }, [qcAnalyticsForm.baselineYearLayerKey, qcAnalyticsForm.baselineObjectId]);
    useEffect(() => {
        if (!loadCategory.isLoading && loadCategory.data) {
            setSectors(
                loadCategory.data['sector'].map((d) => {
                    return {
                        id: d.id,
                        name: d.name,
                        selected: true
                    } as ISelection;
                })
            );
            setSubsectors(
                loadCategory.data['subsector'].map((d) => {
                    return {
                        id: d.id,
                        name: d.name,
                        selected: true
                    } as ISelection;
                })
            );
            setCategories(
                loadCategory.data['category'].map((d) => {
                    return {
                        id: d.id,
                        name: d.name,
                        selected: true
                    } as ISelection;
                })
            );
            setLoading(false);
        }
    }, [loadCategory.data, loadCategory.isLoading]);
    useEffect(() => {
        // we have to redefine function with new values otherwise we will see
        // stale values for i.e., the values it held when it was
        // initially registered. So on any change we redefine function and re-register it.
        const updateCatsInQcAnalyticsForm = () => {
            // validate
            const selections = categories
                .filter((category) => category.selected) // Filter categories where selected is true
                .map((category) => category.name);
            if (selections && selections.length > 0) {
                setQcAnalyticsForm((currentForm) => {
                    return {
                        ...currentForm,
                        categories: [...selections],
                        filterJson: selections.length === categories.length ? false : true
                    } as IQcAnalyticsForm;
                });
                return true;
            } else {
                alert('Please select atleast one category to proceed');
                return false;
            }
        };
        // if (isActiveStep)
        registerCustomNextLogic(updateCatsInQcAnalyticsForm, stepIndex);
    }, [categories]);
    const handleToggle = (value: ISelection) => (event) => {
        const isSelected = event.target.checked;
        const { updatedSectors, updatedSubsectors, updatedCategories } = handleSelection(
            value,
            sectors,
            subsectors,
            categories,
            isSelected
        );
        setSectors(updatedSectors);
        setSubsectors(updatedSubsectors);
        setCategories(updatedCategories);
    };
    const clearAllSelections = () => {
        setSectors(
            sectors.map((d) => {
                return { ...d, selected: false };
            })
        );
        setSubsectors(
            subsectors.map((d) => {
                return { ...d, selected: false };
            })
        );
        setCategories(
            categories.map((d) => {
                return { ...d, selected: false };
            })
        );
    };
    if (loading) return <>Loading...</>;
    return (
        <>
            <BaseButton
                variant="contained"
                color="secondary"
                startIcon={<MdClearAll />}
                onClick={clearAllSelections}
            >
                Clear All Selections
            </BaseButton>
            <Grid container spacing={2}>
                <Grid size={{ xs: 4 }}>
                    <Box style={{ maxHeight: 300, overflowY: 'auto', maxWidth: '90%' }}>
                        <List
                            sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}
                            component="nav"
                            aria-labelledby="nested-list-subheader"
                            subheader={
                                <ListSubheader component="div" id="nested-list-subheader">
                                    Sector
                                </ListSubheader>
                            }
                        >
                            {sectors.map((item) => {
                                const labelId = `checkbox-list-label-${item.id}`;
                                return (
                                    <ListItem key={item.id} disablePadding>
                                        <ListItemButton onClick={handleToggle(item)} dense>
                                            <ListItemIcon>
                                                <Checkbox
                                                    edge="start"
                                                    checked={item.selected}
                                                    tabIndex={-1}
                                                    disableRipple
                                                    inputProps={{ 'aria-labelledby': labelId }}
                                                />
                                            </ListItemIcon>
                                            <ListItemText id={labelId} primary={item.name} />
                                        </ListItemButton>
                                    </ListItem>
                                );
                            })}
                        </List>
                    </Box>
                </Grid>
                <Grid size={{ xs: 4 }}>
                    <Box style={{ maxHeight: 500, overflowY: 'auto', maxWidth: '90%' }}>
                        <List
                            sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}
                            component="nav"
                            aria-labelledby="nested-list-subheader"
                            subheader={
                                <ListSubheader component="div" id="nested-list-subheader">
                                    Subsector
                                </ListSubheader>
                            }
                        >
                            {subsectors.map((item) => {
                                const labelId = `checkbox-list-label-${item.id}`;
                                return (
                                    <ListItem key={item.id} disablePadding>
                                        <ListItemButton onClick={handleToggle(item)} dense>
                                            <ListItemIcon>
                                                <Checkbox
                                                    edge="start"
                                                    checked={item.selected}
                                                    tabIndex={-1}
                                                    disableRipple
                                                    inputProps={{ 'aria-labelledby': labelId }}
                                                />
                                            </ListItemIcon>
                                            <ListItemText id={labelId} primary={item.name} />
                                        </ListItemButton>
                                    </ListItem>
                                );
                            })}
                        </List>
                    </Box>
                </Grid>
                <Grid size={{ xs: 4 }}>
                    <Box style={{ maxHeight: 700, overflowY: 'auto', maxWidth: '90%' }}>
                        <List
                            sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}
                            component="nav"
                            aria-labelledby="nested-list-subheader"
                            subheader={
                                <ListSubheader component="div" id="nested-list-subheader">
                                    Category
                                </ListSubheader>
                            }
                        >
                            {categories.map((item) => {
                                const labelId = `checkbox-list-label-${item.id}`;
                                return (
                                    <ListItem key={item.id} disablePadding>
                                        <ListItemButton onClick={handleToggle(item)} dense>
                                            <ListItemIcon>
                                                <Checkbox
                                                    edge="start"
                                                    checked={item.selected}
                                                    tabIndex={-1}
                                                    disableRipple
                                                    inputProps={{ 'aria-labelledby': labelId }}
                                                />
                                            </ListItemIcon>
                                            <ListItemText id={labelId} primary={item.name} />
                                        </ListItemButton>
                                    </ListItem>
                                );
                            })}
                        </List>
                    </Box>
                </Grid>
            </Grid>
        </>
    );
}
