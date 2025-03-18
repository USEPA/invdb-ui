import { IAdminItem } from '@/models/IAdminItem';

export const ADMIN_ITEMS: IAdminItem[] = [
    {
        title: 'Add / Update Excel Reports',
        component: 'ExcelReport'
    },
    {
        title: 'Modify Emissions QC Load Target',
        component: 'EmissionsQc'
    },
    {
        title: 'Initialize Target Year',
        component: 'TargetYearInit'
    },
    {
        title: 'Modify Table(s)',
        component: 'ModifyTable'
    }
];
