import { YearUsecaseContext } from '@/context/YearUsecaseContext';
import { ISourceFile } from '@/models/ISourceFile';
import { dataFileService } from '@/services/dataFileService';
import { useQuery } from '@tanstack/react-query';
import { useContext, useState, useRef } from 'react';
import { GridColDef, GridRenderCellParams, GridValueFormatterParams } from '@mui/x-data-grid';
import DataTable from '@/components/DataTable';
import Checkbox from '@mui/material/Checkbox';
import { FileDownload } from '../../FileDownload';
import { formatDate } from '@/utils/dateUtil';
import Button from '@mui/material/Button';
import DataFileHistory from '../History';
import DataFileErrorLog from '../ErrorLog';

const label = { inputProps: { 'aria-label': 'Select Data File' } };

export default function DataFileDisplay() {
    const context = useContext(YearUsecaseContext);
    const [isHistoryDialogOpen, setHistoryDialogOpen] = useState(false);
    const [isErrorDialogOpen, setErrorDialogOpen] = useState(false);
    const [sourceFileId, setSourceFileId] = useState<number>();
    const [lastAttchLinkedDt, setLastAttchLinkedDt] = useState<string>();
    const downloadAttachmentIds = useRef<number[]>([]);
    const deleteSourceFileIds = useRef<number[]>([]);
    const errorLogSourceFile = useRef<ISourceFile>();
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
            headerName: 'Source Name',
            flex: 1
        },
        { field: 'sectorName', headerName: 'Sector', flex: 0.5 },
        {
            field: 'loadedDate',
            headerName: 'Loaded',
            flex: 0.75,
            valueFormatter: (params: GridValueFormatterParams<string>) => {
                if (params.value == null) {
                    return '';
                }
                return formatDate(params.value);
            }
        },
        {
            field: 'hasError',
            headerName: 'Load Errors',
            flex: 0.4,
            renderCell: (params: GridRenderCellParams<any, boolean>) => (
                <>
                    {params.value && (
                        <Button
                            variant="text"
                            onClick={() => handleViewError(params.row)}
                            style={{ textTransform: 'none' }}
                        >
                            View Errors
                        </Button>
                    )}
                </>
            )
        },
        {
            field: 'processedDate',
            headerName: 'Processed',
            flex: 0.75,
            valueFormatter: (params: GridValueFormatterParams<string>) => {
                if (params.value == null) {
                    return '';
                }
                return formatDate(params.value);
            }
        },
        { field: 'attachmentName', headerName: 'Data File Name', flex: 1 },
        {
            field: '',
            headerName: 'History',
            flex: 0.25,
            renderCell: (params: GridRenderCellParams) => (
                <Button
                    variant="text"
                    onClick={() =>
                        handleViewHistory(params.row.sourceFileId, params.row.lastAttchLinkedDt)
                    }
                    style={{ textTransform: 'none', paddingLeft: '0px' }}
                >
                    View
                </Button>
            )
        }
    ];

    const handleChange = (fileId: string, event: React.ChangeEvent<HTMLInputElement>) => {
        const str = fileId.split('::');
        const srcFileId = Number(str[0]);
        const attachmentId = Number(str[1]);
        if (event.target.checked) {
            downloadAttachmentIds.current.push(attachmentId);
            deleteSourceFileIds.current.push(srcFileId);
        } else {
            const index = downloadAttachmentIds.current.findIndex((a) => a === attachmentId);
            if (index > 0) downloadAttachmentIds.current.splice(index, 1);
            const srcIndex = deleteSourceFileIds.current.findIndex((a) => a === srcFileId);
            if (index > 0) deleteSourceFileIds.current.splice(srcIndex, 1);
        }
    };
    const handleViewError = (sourceFile: ISourceFile) => {
        errorLogSourceFile.current = sourceFile;
        setErrorDialogOpen(true);
    };
    const handleViewHistory = (srcFileId: number, lastAttchLinkedDt: string) => {
        setSourceFileId(srcFileId);
        setLastAttchLinkedDt(lastAttchLinkedDt);
        setHistoryDialogOpen(true);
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
            <FileDownload attachmentIds={downloadAttachmentIds.current} />
            {isHistoryDialogOpen && sourceFileId && lastAttchLinkedDt && (
                <DataFileHistory
                    sourceFileId={sourceFileId}
                    attchLinkedDt={lastAttchLinkedDt}
                    open={isHistoryDialogOpen}
                    onClose={() => setHistoryDialogOpen(false)}
                />
            )}
            {isErrorDialogOpen && errorLogSourceFile.current && (
                <DataFileErrorLog
                    sourceFile={errorLogSourceFile.current}
                    open={isErrorDialogOpen}
                    onClose={() => setErrorDialogOpen(false)}
                />
            )}
        </>
    );
}
