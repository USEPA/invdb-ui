import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import SummaryInfo from '@/components/common/SummaryInfo';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { ISourceFile } from '@/models/ISourceFile';
import { ISourceFileAttachment } from '@/models/ISourceFileAttachment';
import { sourceFileService } from '@/services/sourceFileService';
import { dateUtil } from '@/utils/dateUtil';
import Checkbox from '@mui/material/Checkbox';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { GridColDef, GridRenderCellParams, GridValueFormatterParams } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useRef, useState } from 'react';
import SourceFileDownload from '../Download';
import SourceFileErrorLog from '../ErrorLog';
import SourceFileRevert from '../Revert';

export default function SourceFileHistory({
    sourceFile,
    open,
    onClose
}: {
    sourceFile: ISourceFile;
    open: boolean;
    onClose: () => void;
}) {
    const { usecase, year } = useYearUsecase();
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
                return dateUtil().formatDate(params.value);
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
            headerName: 'Last Processed',
            flex: 0.75,
            valueFormatter: (params: GridValueFormatterParams<string>) => {
                if (params.value == null) {
                    return '';
                }
                return dateUtil().formatDate(params.value);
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
                    {dateUtil().areDatesEqual(params.row.lastSrcfileLinkedDt, lastAttchLinkedDt) ? (
                        <span>N/A</span>
                    ) : (
                        <BaseButton
                            variant="text"
                            onClick={() => handleRevert(params.row.attachmentId)}
                            style={{ textTransform: 'none', paddingLeft: '0px' }}
                        >
                            Revert
                        </BaseButton>
                    )}
                </>
            )
        }
    ];
    const summaryInfo = [
        ['Year:', year.toString()],
        ['Use Case:', usecase.displayName],
        ['Source Name:', sourceFile.sourceName]
    ];
    const handleChange = (attachmentId: number, event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.checked) {
            downloadAttachmentIds.push(attachmentId);
        } else {
            const index = downloadAttachmentIds.findIndex((a) => a === attachmentId);
            if (index >= 0) downloadAttachmentIds.splice(index, 1);
        }
    };
    const handleViewError = (pSourceFile: ISourceFile) => {
        errorLogSourceFile.current = pSourceFile;
        // add source name
        errorLogSourceFile.current.sourceName = sourceFile.sourceName;
        setErrorDialogOpen(true);
    };
    const handleRevert = (attachmentId: number) => {
        setRevertAttachmentId(attachmentId);
        setIsRevert(true);
    };
    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.SOURCE_FILE_ATTACHMENTS(sourceFileId),
        queryFn: () => sourceFileService().getSourceFileHistory(sourceFileId)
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
                    <SummaryInfo data={summaryInfo} />
                    <br />
                    <br />
                    <DataTable
                        columns={headers}
                        rows={sourceFileAttachments}
                        rowIdColumn="attachmentId"
                        loading={isLoading}
                    />
                    {!isLoading && sourceFileAttachments.length > 0 && (
                        <SourceFileDownload ids={downloadAttachmentIds} />
                    )}
                </DialogContent>
                <DialogActions>
                    <BaseButton onClick={onClose}>Close</BaseButton>
                </DialogActions>
            </Dialog>
            {isRevert && revertAttachmentId && (
                <SourceFileRevert
                    attachmentId={revertAttachmentId}
                    sourceFileId={sourceFileId}
                    onRevertComplete={(sDate: string) => {
                        setIsRevert(false);
                        setLastAttchLinkedDt(sDate);
                    }}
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
