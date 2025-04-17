import { GridColDef } from '@mui/x-data-grid';

export interface ISourceFileSummaryDetails {
    filetype: string;
    details: {
        sourceName: string;
        sectorName: string;
        lastUploadDate: Date;
        lastUploadBy: string;
        filename: string;
    }[];
    title: string;
    headers: GridColDef[];
}
