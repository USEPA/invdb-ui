import { IQcAnalyticsForm } from '@/models/IQcAnalyticsForm';
import { IQcAnalyticsFormMetrics } from '@/models/IQcAnalyticsFormMetrics';
import { useEffect, useState } from 'react';
import QcAnalyticMetricsRecalcs from './Recalculations';
import QcAnalyticMetricsTimeSeriesOutlier from './TimeSeriesOutliers';
import QcAnalyticMetricsInternalComp from './InternalComparison';

export default function QcAnalyticMetrics({
    // isActiveStep,
    stepIndex,
    qcAnalyticsForm,
    setQcAnalyticsForm,
    registerCustomNextLogic
}: {
    // isActiveStep: boolean;
    stepIndex: number;
    qcAnalyticsForm: IQcAnalyticsForm;
    setQcAnalyticsForm: (
        form: IQcAnalyticsForm | ((form: IQcAnalyticsForm) => IQcAnalyticsForm)
    ) => void;
    registerCustomNextLogic: (logic, index) => void;
}) {
    const [metricsForm, setMetricsForm] = useState<IQcAnalyticsFormMetrics>({});
    const [key, setKey] = useState(0);
    useEffect(() => {
        // if (qcAnalyticsForm.reloadMetrics) {
        const mForm = qcAnalyticsForm.metricsForm;
        const yearLayerkey = mForm.comparatorYearLayerKey ? mForm.comparatorYearLayerKey : '';
        const compOpts = mForm.comparatorOptions ? mForm.comparatorOptions : {};
        let comparatorYearLayerKey = '';
        setMetricsForm(() => {
            // check if the key exists in compOpts
            if (Object.keys(compOpts).includes(yearLayerkey)) {
                comparatorYearLayerKey = yearLayerkey;
            }
            return {
                isRecalculations: false,
                comparatorYearLayerKey: comparatorYearLayerKey,
                comparatorObjectId: 0, // on reload the arch object we always select is Current
                comparatorOptions: compOpts,
                isTimeSeriersOutliers: false,
                tsYearOptions: mForm.tsYearOptions ? mForm.tsYearOptions : [],
                isInternalComparison: false
            } as IQcAnalyticsFormMetrics;
        });
        setKey((prev) => prev + 1);
    }, [qcAnalyticsForm.baselineYearLayerKey, qcAnalyticsForm.baselineObjectId]);

    useEffect(() => {
        // we have to redefine function with new values otherwise we will see
        // stale values for i.e., the values it held when it was
        // initially registered. So on any change we redefine function and re-register it.
        const updateMetricsInQcAnalyticsForm = () => {
            // validate
            if (
                metricsForm.isRecalculations ||
                metricsForm.isTimeSeriersOutliers ||
                metricsForm.isInternalComparison
            ) {
                if (metricsForm.isRecalculations && !metricsForm.comparatorYearLayerKey) {
                    alert('Please select atleast one checkbox to proceed');
                    return false;
                }
                if (
                    metricsForm.isTimeSeriersOutliers &&
                    metricsForm.tsYearsSelected &&
                    metricsForm.tsYearsSelected.length <= 0
                ) {
                    alert('Please select atleast one outlier year');
                    return false;
                }
            } else {
                alert('Please select atleast one checkbox to proceed');
                return false;
            }
            setQcAnalyticsForm((currentForm) => {
                return {
                    ...currentForm,
                    metricsForm: {
                        ...metricsForm
                    }
                } as IQcAnalyticsForm;
            });
            return true;
        };
        //if (isActiveStep)
        registerCustomNextLogic(updateMetricsInQcAnalyticsForm, stepIndex);
    }, [metricsForm]);

    return (
        <div>
            <QcAnalyticMetricsRecalcs
                key={`recalcs-${key}`}
                metricsForm={metricsForm}
                setMetricsForm={setMetricsForm}
            />
            <QcAnalyticMetricsTimeSeriesOutlier
                key={`tsoutlier-${key}`}
                metricsForm={metricsForm}
                setMetricsForm={setMetricsForm}
            />
            <QcAnalyticMetricsInternalComp
                metricsForm={metricsForm}
                setMetricsForm={setMetricsForm}
            />
        </div>
    );
}
