import { IAdminItem } from '@/models/IAdminItem';

export const ADMIN_ITEMS: IAdminItem[] = [
    {
        title: 'Add / Update Excel Reports',
        component: 'ExcelReport'
    },
    {
        title: 'Modify Emissions QC Load Target (under development)',
        component: 'EmissionsQc'
    },
    {
        title: 'Initialize New Year',
        component: 'TargetYearInit'
    },
    {
        title: 'Update Dim Table(s)',
        component: 'ModifyTable'
    },
    {
        title: 'Add / Edit User Profile',
        component: 'UserProfile'
    },
    {
        title: 'Restart Python Container (under development)',
        component: 'RestartPython'
    }
];
