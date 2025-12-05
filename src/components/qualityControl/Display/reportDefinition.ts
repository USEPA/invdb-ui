import { IDimReport } from '@/models/IDimReport';
import QcDiffDefaultDisplay from './Default';
import StateCrossTabDisplay from './StateCrossTab';

export function getReportDefinition(selectedReport: IDimReport) {
    let reportDefinition: {
        label: string;
        component: ({ ...props }: { [key: string]: any }) => JSX.Element;
    };
    switch (selectedReport.reportName) {
        case 'State Cross Tab':
            reportDefinition = {
                label: selectedReport.reportTitle,
                component: StateCrossTabDisplay
            };
            break;
        default:
            reportDefinition = {
                label: selectedReport.reportTitle,
                component: QcDiffDefaultDisplay
            };
    }

    return reportDefinition;
}
