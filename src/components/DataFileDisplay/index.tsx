import { DataGrid, GridColDef, GridValueGetterParams } from '@mui/x-data-grid';

export default function DataFileDisplay() {
    const headers: GridColDef[] = [
        { field: 'sourceName', headerName: 'Source Name' },
        { field: 'sectorName', headerName: 'Sector' },
        { field: 'loadedDate', headerName: 'Loaded' },
        { field: 'hasError', headerName: 'Load Errors' },
        { field: 'processedDate', headerName: 'Processed' }
    ];
    return <></>;
    // return <DataGrid />;
}
