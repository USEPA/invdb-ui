import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import { useQuery } from '@tanstack/react-query';
import { dataFileService } from '@/services/dataFileService';
import { GridColDef, GridRenderCellParams, GridValueFormatterParams } from '@mui/x-data-grid';
import { areDatesEqual, formatDate } from '@/utils/dateUtil';
import DataTable from '@/components/DataTable';
import { ISourceFileAttachment } from '@/models/ISourceFileAttachment';
import { FileDownload } from '../../FileDownload';
import CircularProgress from '@mui/material/CircularProgress';
import { useContext, useRef, useState } from 'react';
import DataFileRevert from '../Revert';
import DataFileSummary from '../Summary';
import { ISourceFile } from '@/models/ISourceFile';
import { YearUsecaseContext } from '@/context/YearUsecaseContext';
import DataFileErrorLog from '../ErrorLog';

export default function DataFileHistory({
    sourceFile,
    open,
    onClose
}: {
    sourceFile: ISourceFile;
    open: boolean;
    onClose: () => void;
}) {
    const context = useContext(YearUsecaseContext);
    const sourceFileId = sourceFile.sourceFileId;
    const errorLogSourceFile = useRef<ISourceFile>();
    const downloadAttachmentIds: number[] = [];
    const [isRevert, setIsRevert] = useState(false);
    const [revertAttachmentId, setRevertAttachmentId] = useState<number>();
    const [lastAttchLinkedDt, setLastAttchLinkedDt] = useState(sourceFile.lastAttchLinkedDt + '');
    const label = { inputProps: { 'aria-label': 'Select Data File Attachment' } };
    const [isErrorDialogOpen, setErrorDialogOpen] = useState(false);
    const headers: GridColDef[] = [
        {
            field: 'key',
            headerName: '',
            width: 7,
            renderCell: (params: GridRenderCellParams) => (
                <>
                    <Checkbox
                        {...label}
                        onChange={(event) => handleChange(params.row.attachmentId, event)}
                    />
                </>
            )
        },
        { field: 'attachmentName', headerName: 'File Name', flex: 1 },
        {
            field: 'loadedDate',
            headerName: 'Loaded Date',
            flex: 0.75,
            valueFormatter: (params: GridValueFormatterParams<string>) => {
                if (params.value == null) {
                    return '';
                }
                return formatDate(params.value);
            }
        },
        { field: 'loadedBy', headerName: 'Loaded By', flex: 0.5 },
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
                            View
                        </Button>
                    )}
                </>
            )
        },
        {
            field: 'processedDate',
            headerName: 'Last Processed',
            flex: 0.75,
            valueFormatter: (params: GridValueFormatterParams<string>) => {
                if (params.value == null) {
                    return '';
                }
                return formatDate(params.value);
            }
        },
        {
            field: '',
            headerName: 'Revert to this File',
            flex: 0.5,
            sortable: false,
            filterable: false,
            renderCell: (params: GridRenderCellParams) => (
                <>
                    {areDatesEqual(params.row.lastSrcfileLinkedDt, lastAttchLinkedDt) ? (
                        <span>N/A</span>
                    ) : (
                        <Button
                            variant="text"
                            onClick={() => handleRevert(params.row.attachmentId)}
                            style={{ textTransform: 'none', paddingLeft: '0px' }}
                        >
                            Revert
                        </Button>
                    )}
                </>
            )
        }
    ];
    const handleChange = (attachmentId: number, event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.checked) {
            downloadAttachmentIds.push(attachmentId);
        } else {
            const index = downloadAttachmentIds.findIndex((a) => a === attachmentId);
            if (index > 0) downloadAttachmentIds.splice(index, 1);
        }
    };
    const handleViewError = (sourceFile: ISourceFile) => {
        errorLogSourceFile.current = sourceFile;
        setErrorDialogOpen(true);
    };
    const handleRevert = (attachmentId: number) => {
        setRevertAttachmentId(attachmentId);
        setIsRevert(true);
    };
    const { isLoading, data } = useQuery({
        queryKey: ['dataFileAttachments', sourceFileId],
        queryFn: () => dataFileService().getSourceFileHistory(sourceFileId)
    });
    const sourceFileAttachments: ISourceFileAttachment[] = data
        ? (data as ISourceFileAttachment[])
        : [];
    return (
        <>
            <Dialog
                open={open}
                onClose={onClose}
                scroll="paper"
                aria-labelledby="alert-dialog-title"
                maxWidth="lg"
                fullWidth
            >
                <DialogTitle id="alert-dialog-title">Data File History</DialogTitle>
                <DialogContent>
                    <DataFileSummary
                        sourceFile={sourceFile}
                        year={context.year}
                        layer={context.usecase.displayName}
                    />
                    <br />
                    <br />
                    {isLoading ? (
                        <CircularProgress />
                    ) : (
                        <>
                            <DataTable
                                columns={headers}
                                rows={sourceFileAttachments}
                                rowIdColumn="attachmentId"
                            />
                            <FileDownload attachmentIds={downloadAttachmentIds} />
                        </>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose}>Close</Button>
                </DialogActions>
            </Dialog>
            {isRevert && revertAttachmentId && (
                <DataFileRevert
                    attachmentId={revertAttachmentId}
                    sourceFileId={sourceFileId}
                    onRevertComplete={(sDate: string) => {
                        setIsRevert(false);
                        setLastAttchLinkedDt(sDate);
                    }}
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
