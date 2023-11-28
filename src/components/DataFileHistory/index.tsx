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
import { FileDownload } from '../FileDownload';

export default function DataFileHistory({
    sourceFileId,
    lastAttchLinkedDt,
    open,
    onClose
}: {
    sourceFileId: number;
    lastAttchLinkedDt: string;
    open: boolean;
    onClose: () => void;
}) {
    const downloadAttachmentIds: number[] = [];
    const label = { inputProps: { 'aria-label': 'Select Data File Attachment' } };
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
                            onClick={handleViewError}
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
    const handleViewError = () => {
        alert('Not yet implemented');
    };
    const handleRevert = (attachmentId: number) => {
        alert('Not yet implemented: ' + attachmentId);
    };
    const { isLoading, data } = useQuery({
        queryKey: ['dataFileAttachments', sourceFileId],
        queryFn: () => dataFileService().getSourceFileHistory(sourceFileId)
    });
    if (isLoading) return <div>Loading...</div>;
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
                    <DataTable
                        columns={headers}
                        rows={sourceFileAttachments}
                        rowIdColumn="attachmentId"
                    />
                    <FileDownload attachmentIds={downloadAttachmentIds} />
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose}>Close</Button>
                </DialogActions>
            </Dialog>
        </>
    );
}
