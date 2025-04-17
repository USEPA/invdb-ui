import { IExportFormat } from '@/models/IExportFormat';

export const EXPORT_FORMATS: IExportFormat[] = [
    {
        type: 'excel',
        display: 'Excel',
        fileExtension: '.xlsx'
    },
    {
        type: 'json',
        display: 'Json',
        fileExtension: '.json'
    },
    {
        type: 'csv',
        display: 'Csv',
        fileExtension: '.csv'
    }
];
