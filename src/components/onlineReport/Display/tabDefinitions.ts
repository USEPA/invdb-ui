import ArComparisions from './ArComparisions';
import EmissionsChange from './EmissionsChange';
import EmissionsKilotonYr from './EmissionsKilotonYr';
import EmissionsMMTYr from './EmissionsMMTYr';
import GwpComparison from './GwpComparison';

export function getTabDefinitions(tabs: { tabName: string; tabLabel: string }[] | undefined) {
    const tabDefinitions: {
        label: string;
        component: ({ ...props }: { [key: string]: any }) => JSX.Element;
    }[] = [];
    tabs?.forEach((t) => {
        switch (t.tabName) {
            case 'emissions_mmt_yr':
                tabDefinitions.push({
                    label: t.tabLabel,
                    component: EmissionsMMTYr
                });
                break;
            case 'emission_change':
                tabDefinitions.push({
                    label: t.tabLabel,
                    component: EmissionsChange
                });
                break;
            case 'emissions_kt_yr':
                tabDefinitions.push({
                    label: t.tabLabel,
                    component: EmissionsKilotonYr
                });
                break;
            case 'ar5_ar6_compare':
                tabDefinitions.push({
                    label: t.tabLabel,
                    component: ArComparisions
                });
                break;
            case 'gwp_comparison':
                tabDefinitions.push({
                    label: t.tabLabel,
                    component: GwpComparison
                });
                break;
            default:
        }
    });
    return tabDefinitions;
}
