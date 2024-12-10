import Step1 from '@/components/qcAnalyticTool/Step1';
import Step2 from '@/components/qcAnalyticTool/Step2';
import NotImplemented from '@/pages/NotImplemented';

export const updateLocalStorage = (key: string | undefined, value: any) => {
    if (key) {
        localStorage.setItem(key, JSON.stringify(value));
    }
};

const Step1Wrapper = ({ ...props }: { [key: string]: any }) => {
    return (
        <Step1
            onSelectionsChanged={() => {}}
        />
    );
};

const Step2Wrapper = ({ ...props }: { [key: string]: any }) => {
    return (
        <Step2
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
        component: Step2Wrapper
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
