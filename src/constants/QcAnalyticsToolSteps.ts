import QcAnalyticSelectBaseline from '@/components/qcAnalyticsTool/SelectBaseline';
import QcAnalyticSelectCategory from '@/components/qcAnalyticsTool/SelectCategory';
import QcAnalyticSelectColumns from '@/components/qcAnalyticsTool/SelectColumns';
import QcAnalyticMetrics from '@/components/qcAnalyticsTool/SelectMetrics';
import { IQcAnalyticsForm } from '@/models/IQcAnalyticsForm';

export const QC_ANALYTICS_TOOL_STEPS: {
    label: string;
    component: ({
        stepIndex,
        qcAnalyticsForm,
        setQcAnalyticsForm,
        registerCustomNextLogic
    }: {
        stepIndex: number;
        qcAnalyticsForm: IQcAnalyticsForm;
        setQcAnalyticsForm: (
            form: IQcAnalyticsForm | ((form: IQcAnalyticsForm) => IQcAnalyticsForm)
        ) => void;
        registerCustomNextLogic: (logic, index) => void;
    }) => JSX.Element;
}[] = [
    {
        label: 'Select Baseline Data',
        component: QcAnalyticSelectBaseline
    },
    {
        label: 'Select QC Metrics',
        component: QcAnalyticMetrics
    },
    {
        label: 'Select Categories of Interest',
        component: QcAnalyticSelectCategory
    },
    {
        label: 'Select Columns to be Summarized',
        component: QcAnalyticSelectColumns
    }
];
