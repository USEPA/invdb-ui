import { QUERY_KEY } from '@/constants/QueryKey';
import { IQcAnalyticsFormBaseline } from '@/models/IQcAnalyticsFormBaseline';
import { qualityAnalyticsService } from '@/services/qualityAnalyticsService';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Grid from '@mui/material/Grid2';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { FormControl } from '@mui/material';
import { IQcAnalyticsForm } from '@/models/IQcAnalyticsForm';
import { useYearUsecase } from '@/context/YearUsecaseContext';

export default function QcAnalyticSelectBaseline({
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
    const { usecase, year } = useYearUsecase();
    const [selectedKey, setSelectedKey] = useState('');
    const [archiveObjList, setArchiveObjList] = useState<IQcAnalyticsFormBaseline[]>([]);
    const [archiveObjectId, setArchiveObjectId] = useState<number>();
    const [baselineDataExists, setBaselineDataExists] = useState(false);
    const [loading, setLoading] = useState(true);
    const [baselineOptions, setBaselineOptions] = useState<
        Record<string, IQcAnalyticsFormBaseline[]>
    >({});
    const { data, isLoading } = useQuery({
        queryKey: QUERY_KEY.QC_ANALYTICS_BASELINE(),
        queryFn: () => qualityAnalyticsService().getBaselineOptions()
    });
    useEffect(() => {
        if (!isLoading && data) {
            const entries = Object.entries(data);
            if (entries.length > 0) {
                let yearLayerKey = `PY${year} - ${usecase.displayName}`;
                // check if the key exists in data
                if (!Object.keys(data).includes(yearLayerKey)) {
                    // if doesn't exist set to first key in the map
                    yearLayerKey = entries[0][0];
                }
                setBaselineOptions({ ...data });
                setSelectedKey(yearLayerKey);
                setArchiveObjectId(0);
                setArchiveObjList([...(data[yearLayerKey] as IQcAnalyticsFormBaseline[])]);
                setBaselineDataExists(true);
            } else {
                setBaselineDataExists(false);
            }
            setLoading(false);
        }
    }, [data, isLoading]);
    // Handle selection of the first dropdown
    const handleYearLayerChange = (event) => {
        const key = event.target.value;
        setSelectedKey(key);
        setArchiveObjectId(0);
        setArchiveObjList(baselineOptions[key]);
    };
    const handleArchiveObjChange = (event) => {
        setArchiveObjectId(event.target.value);
    };
    useEffect(() => {
        // we have to redefine function with new values otherwise we will see
        // stale values for archiveObjectId i.e., the value it held when it was
        // initially registered. So on any change we redefine function and re-register it.
        const updateQcAnalyticsForm = () => {
            setQcAnalyticsForm((currentForm) => {
                if (
                    currentForm.baselineYearLayerKey !== selectedKey ||
                    currentForm.baselineObjectId !== archiveObjectId
                ) {
                    const baseline = archiveObjList.find((b) => b.archiveObjId === archiveObjectId);
                    if (baseline) {
                        // set comparator recalculation list and also default key
                        // comparator should default to previous year same layer current.
                        // list should exclude current selection
                        const comparatorOptions: { [key: string]: IQcAnalyticsFormBaseline[] } = {
                            ...baselineOptions
                        };
                        comparatorOptions[selectedKey] = comparatorOptions[selectedKey].filter(
                            (obj) => obj.archiveObjId !== archiveObjectId
                        );
                        // Check if the array is empty and delete the key if it is
                        if (comparatorOptions[selectedKey].length === 0) {
                            delete comparatorOptions[selectedKey];
                        }
                        return {
                            baselineYearLayerKey: selectedKey,
                            baselineObjectId: archiveObjectId,
                            baselinePkgAttachmentId: baseline.archivePkgAttachmentId,
                            baselineObjName: baseline.archiveObjName,
                            //reloadMetrics: true,
                            metricsForm: {
                                comparatorOptions: comparatorOptions,
                                comparatorYearLayerKey: `PY${baseline.year - 1} - ${
                                    baseline.layer
                                }`,
                                tsYearOptions: Array.from(
                                    { length: 5 },
                                    (_, i) => baseline.year - i - 1
                                ).sort()
                            }
                        } as IQcAnalyticsForm;
                    }
                }
                return currentForm;
            });
            return true;
        };
        //if (isActiveStep)
        registerCustomNextLogic(updateQcAnalyticsForm, stepIndex);
    }, [archiveObjectId, selectedKey]);

    if (loading) return <>Loading...</>;
    if (!baselineDataExists) return <h4> No Archive Data Exist!!!</h4>;
    return (
        <Grid container spacing={3} style={{ padding: 20 }}>
            <Grid size={{ xs: 4 }}>
                <FormControl fullWidth>
                    <Select value={selectedKey} onChange={handleYearLayerChange}>
                        {Object.keys(baselineOptions).map((key, index) => (
                            <MenuItem key={index} value={key} aria-label={key}>
                                {key}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Grid>
            <Grid size={{ xs: 8 }}>
                <FormControl fullWidth>
                    <Select value={archiveObjectId} onChange={handleArchiveObjChange}>
                        {archiveObjList?.map((value, index) => (
                            <MenuItem
                                key={index}
                                value={value.archiveObjId}
                                aria-label={value.displayName}
                            >
                                {value.displayName}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Grid>
        </Grid>
    );
}
