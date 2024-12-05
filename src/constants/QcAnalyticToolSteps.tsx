import Step1 from '@/components/qcAnalyticTool/Step1';
import ArchiveObjectSelect from '@/components/qcAnalyticTool/Step1/ArchiveObjectSelect';
import YearLayerSelect from '@/components/qcAnalyticTool/Step1/YearLayerSelect';
import NotImplemented from '@/pages/NotImplemented';

const Step1Wrapper = ({ ...props }: { [key: string]: any }) => {
    return (
        <Step1
            onSelectionsChanged={() => {}}
        />
    );
};

export const QC_ANALYTIC_TOOL_STEPS: {
    label: string;
    component: ({ ...props }: { [key: string]: any }) => JSX.Element;
}[] = [
    {
        label: 'Select Baseline Data',
        component: Step1Wrapper
    },
    {
        label: 'Select QC Metrics',
        component: NotImplemented
    },
    {
        label: 'Select Categories of Interest',
        component: NotImplemented
    },
    {
        label: 'Select Columns to be Summarized',
        component: NotImplemented
    }
];
