import NotImplemented from '@/pages/NotImplemented';

export const QC_ANALYTIC_TOOL_STEPS: {
    label: string;
    component: ({ ...props }: { [key: string]: any }) => JSX.Element;
}[] = [
    {
        label: 'Select Baseline Data',
        component: NotImplemented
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
