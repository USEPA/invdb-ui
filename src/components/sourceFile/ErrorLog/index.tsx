import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import Export from '@/components/common/Export';
import SummaryInfo from '@/components/common/SummaryInfo';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { ISourceFile } from '@/models/ISourceFile';
import { ISourceFileErrorLogWrapper } from '@/models/ISourceFileErrorLogWrapper';
import { sourceFileService } from '@/services/sourceFileService';
import { dateUtil } from '@/utils/dateUtil';

import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { GridColDef } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';

export default function SourceFileErrorLog({
    sourceFile,
    open,
    onClose
}: {
    sourceFile: ISourceFile;
    open: boolean;
    onClose: () => void;
}) {
    const { usecase, year } = useYearUsecase();
    const attachmentId = sourceFile.attachmentId;
    const headers: GridColDef[] = [
        {
            field: 'fieldName',
            headerName: 'Column Information Error',
            flex: 0.35
        },
        { field: 'rowNumber', headerName: 'Reference Row', flex: 0.25 },
        {
            field: 'fieldValue',
            headerName: 'Incorrect Value',
            flex: 0.25
        },
        { field: 'explanation', headerName: 'Explanation', flex: 1 }
    ];
    const { isLoading, data } = useQuery({
        queryKey: ['sourceFileErrors', attachmentId],
        queryFn: () => sourceFileService().getErrorLogs(attachmentId)
    });
    const sourceFileErrorLogWrapper: ISourceFileErrorLogWrapper | null = data ? (data as ISourceFileErrorLogWrapper) : null;
    const sourceFileErrorLogs = sourceFileErrorLogWrapper ? [
        ...sourceFileErrorLogWrapper.validationLogLoadDtos,
        ...sourceFileErrorLogWrapper.validationLogExtractDtos.map(x => {
            return {
                logId: x.logId,
                fieldName: `Dim Emissions QC ID - ${x.emissionsQcLoadTargetId}`,
                rowNumber: x.cellLocation,
                fieldValue: x.cellValue,
                explanation: x.description,
            }
        })
    ] : [];
    const summaryInfo = [
        ['Year:', year.toString()],
        ['Use Case:', usecase.displayName],
        ['Source Name:', sourceFile.sourceName],
        ['Data File Name:', sourceFile.attachmentName],
        ['Loaded:', dateUtil().formatDate(sourceFile.loadedDate + '')]
    ];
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
                <DialogTitle id="alert-dialog-title">Data File Load Errors</DialogTitle>
                <DialogContent>
                    <SummaryInfo data={summaryInfo} />
                    <br />
                    <br />
                    <DataTable
                        columns={headers}
                        rows={sourceFileErrorLogs}
                        rowIdColumn="logId"
                        loading={isLoading}
                    />
                </DialogContent>
                <DialogActions>
                    <Export
                        summaryInfo={summaryInfo}
                        data={sourceFileErrorLogs}
                        exportFilename="Error Logs"
                    />
                    <BaseButton onClick={onClose}>Close</BaseButton>
                </DialogActions>
            </Dialog>
        </>
    );
}
