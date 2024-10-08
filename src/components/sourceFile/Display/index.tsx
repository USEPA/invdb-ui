import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import { QUERY_KEY } from '@/constants/QueryKey';
import { ValidationStatus } from '@/constants/ValidationStatus';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { ISourceFile } from '@/models/ISourceFile';
import { ISourceName } from '@/models/ISourceName';
import { sourceFileService } from '@/services/sourceFileService';

import Checkbox from '@mui/material/Checkbox';
import Grid from '@mui/material/Grid2';
import { GridCellParams, GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useRef, useState } from 'react';
import { MdOutlineWarningAmber } from 'react-icons/md';
import SourceFileDelete from '../Delete';
import SourceFileDownload from '../Download';
import SourceFileErrorLog from '../ErrorLog';
import SourceFileHistory from '../History';
import SourceFileMissing from '../Missing';
import { dateUtil } from '@/utils/dateUtil';

const label = { inputProps: { 'aria-label': 'Select Data File' } };

export default function SourceFileDisplay({ sourceNames }: { sourceNames: ISourceName[] }) {
    const { usecase, year } = useYearUsecase();
    const [isHistoryDialogOpen, setHistoryDialogOpen] = useState(false);
    const [isErrorDialogOpen, setErrorDialogOpen] = useState(false);
    const downloadAttachmentIds = useRef<number[]>([]);
    const deleteSourceFileIds = useRef<number[]>([]);
    const errorLogSourceFile = useRef<ISourceFile>();
    const historySourceFile = useRef<ISourceFile>();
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
            flex: 1,
            renderCell: (params: GridRenderCellParams) => (
                <>
                    {params.row.validationStatus === ValidationStatus.Failed && (
                        <MdOutlineWarningAmber style={{ color: 'red' }} />
                    )}
                    &nbsp;
                    {params.value}
                </>
            )
        },
        { field: 'sectorName', headerName: 'Sector', flex: 0.5 },
        {
            field: 'loadedDate',
            headerName: 'Loaded',
            flex: 0.9,
            valueFormatter: (params: GridRenderCellParams<any, string>) => {
                if (!params) {
                    return '';
                }
                return dateUtil().formatDate(params as unknown as string);
            }
        },
        {
            field: 'loadedBy',
            headerName: 'Loaded By',
            flex: 0.6
        },
        {
            field: 'hasError',
            headerName: 'Errors',
            flex: 0.5,
            renderCell: (params: GridRenderCellParams<any, boolean>) => (
                <>
                    {params.value && (
                        <BaseButton
                            variant="text"
                            onClick={() => handleViewError(params.row)}
                            style={{ textTransform: 'none' }}
                        >
                            View
                        </BaseButton>
                    )}
                </>
            )
        },
        {
            field: 'processedDate',
            headerName: 'Processed',
            flex: 1,
            valueFormatter: (params: GridRenderCellParams<any, string>) => {
                if (!params) {
                    return '';
                }
                return dateUtil().formatDate(params as unknown as string);
            }
        },
        { field: 'attachmentName', headerName: 'Data File Name', flex: 1 },
        {
            field: '',
            headerName: 'History',
            flex: 0.5,
            renderCell: (params: GridRenderCellParams) => (
                <BaseButton
                    variant="text"
                    onClick={() => handleViewHistory(params.row)}
                    style={{ textTransform: 'none', paddingLeft: '0px' }}
                >
                    View
                </BaseButton>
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
            if (index >= 0) downloadAttachmentIds.current.splice(index, 1);
            const srcIndex = deleteSourceFileIds.current.findIndex((a) => a === srcFileId);
            if (index >= 0) deleteSourceFileIds.current.splice(srcIndex, 1);
        }
    };
    const handleViewError = (sourceFile: ISourceFile) => {
        errorLogSourceFile.current = sourceFile;
        setErrorDialogOpen(true);
    };
    const handleViewHistory = (sourceFile: ISourceFile) => {
        historySourceFile.current = sourceFile;
        setHistoryDialogOpen(true);
    };
    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.SOURCE_FILES(usecase.id, year),
        queryFn: () => sourceFileService().getSourceFiles(usecase.id, year)
    });
    if (isLoading) return <>Loading...</>;
    const sourceFiles: ISourceFile[] = data ? (data as ISourceFile[]) : [];
    return (
        <>
            <Grid container rowSpacing={1}>
                <Grid size={{ xs: 6 }}>
                    {sourceFiles.length > 0 && (
                        <div
                            style={{
                                padding: '10px'
                            }}
                        >
                            <SourceFileDelete ids={deleteSourceFileIds.current} />
                            <SourceFileDownload ids={downloadAttachmentIds.current} />
                        </div>
                    )}
                </Grid>
                <Grid size={{ xs: 6 }}>
                    <SourceFileMissing sourceNames={sourceNames} sourceFiles={sourceFiles} />
                </Grid>
            </Grid>
            <DataTable
                key={sourceFiles.length}
                columns={headers}
                rows={sourceFiles}
                rowIdColumn="sourceFileId"
            />
            {isHistoryDialogOpen && historySourceFile.current && (
                <SourceFileHistory
                    sourceFile={historySourceFile.current}
                    open={isHistoryDialogOpen}
                    onClose={() => setHistoryDialogOpen(false)}
                />
            )}
            {isErrorDialogOpen && errorLogSourceFile.current && (
                <SourceFileErrorLog
                    sourceFile={errorLogSourceFile.current}
                    open={isErrorDialogOpen}
                    onClose={() => setErrorDialogOpen(false)}
                />
            )}
        </>
    );
}
