import { YearUsecaseContext } from '@/context/YearUsecaseContext';
import { ISourceFile } from '@/models/ISourceFile';
import { dataFileService } from '@/services/dataFileService';
import { useQuery } from '@tanstack/react-query';
import { useContext } from 'react';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import DataTable from '@/components/DataTable';
import Checkbox from '@mui/material/Checkbox';
import { FileDownload } from '../FileDownload';

const label = { inputProps: { 'aria-label': 'Select Data File' } };

export default function DataFileDisplay() {
    const context = useContext(YearUsecaseContext);
    const downloadAttachmentIds: number[] = [];
    const deleteSourceFileIds: number[] = [];
    const headers: GridColDef[] = [
        {
            field: 'key',
            headerName: '',
            width: 7,
            renderCell: (params: GridRenderCellParams) => (
                <>
                    <Checkbox
                        {...label}
                        onChange={(event) =>
                            handleChange(
                                `${params.row.sourceFileId}::${params.row.attachmentId}`,
                                event
                            )
                        }
                    />
                </>
            )
        },
        {
            field: 'sourceName',
            headerName: 'Source Name'
        },
        { field: 'sectorName', headerName: 'Sector' },
        { field: 'loadedDate', headerName: 'Loaded' },
        { field: 'hasError', headerName: 'Load Errors' },
        { field: 'processedDate', headerName: 'Processed' },
        { field: 'attachmentName', headerName: 'Data File Name' },
        { field: '', headerName: 'History' }
    ];

    const handleChange = (fileId: string, event: React.ChangeEvent<HTMLInputElement>) => {
        const str = fileId.split('::');
        const srcFileId = Number(str[0]);
        const attachmentId = Number(str[1]);
        if (event.target.checked) {
            downloadAttachmentIds.push(attachmentId);
            deleteSourceFileIds.push(srcFileId);
        } else {
            const index = downloadAttachmentIds.findIndex((a) => a === attachmentId);
            if (index > 0) downloadAttachmentIds.splice(index, 1);
            const srcIndex = deleteSourceFileIds.findIndex((a) => a === srcFileId);
            if (index > 0) deleteSourceFileIds.splice(srcIndex, 1);
        }
    };
    const { isLoading, data } = useQuery({
        queryKey: ['sourceFiles', context.usecase.id, context.year],
        queryFn: () => dataFileService().getSourceFiles(context.usecase.id, context.year)
    });
    if (isLoading) return <>Loading...</>;
    const sourceFiles: ISourceFile[] = data ? (data as ISourceFile[]) : [];
    return (
        <>
            <DataTable columns={headers} rows={sourceFiles} rowIdColumn="sourceFileId" />
            <FileDownload attachmentIds={downloadAttachmentIds} />
        </>
    );
}
