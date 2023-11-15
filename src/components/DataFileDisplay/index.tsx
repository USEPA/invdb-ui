import { YearUsecaseContext } from '@/context/YearUsecaseContext';
import { ISourceFile } from '@/models/ISourceFile';
import { dataFileService } from '@/services/dataFileService';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useContext } from 'react';

export default function DataFileDisplay() {
    const context = useContext(YearUsecaseContext);
    const headers: GridColDef[] = [
        { field: 'sourceName', headerName: 'Source Name' },
        { field: 'sectorName', headerName: 'Sector' },
        { field: 'loadedDate', headerName: 'Loaded' },
        { field: 'hasError', headerName: 'Load Errors' },
        { field: 'processedDate', headerName: 'Processed' },
        { field: 'attachmentName', headerName: 'Data File Name' },
        { field: '', headerName: 'History' }
    ];

    const { isLoading, data } = useQuery({
        queryKey: ['sourceFiles', context.usecase.id, context.year],
        queryFn: () => dataFileService().getSourceFiles(context.usecase.id, context.year)
    });
    if (isLoading) return <>Loading...</>;
    const sourceFiles: ISourceFile[] = data ? (data as ISourceFile[]) : [];
    return <DataGrid columns={headers} rows={sourceFiles} getRowId={(row) => row.sourceFileId} />;
}
