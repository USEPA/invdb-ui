import DataTable from '@/components/base/DataTable';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { ISourceFileSummary } from '@/models/ISourceFileSummary';
import { sourceFileService } from '@/services/sourceFileService';

import { IconButton } from '@mui/material';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { MdOutlineVisibility } from 'react-icons/md';
import SourceFileSummaryDetails from '../SourceFileSummaryDetails';
import { dateUtil } from '@/utils/dateUtil';

export default function SourceFileSummary() {
    const { usecase, year } = useYearUsecase();
    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.SOURCE_FILE_SUMMARY(usecase.id, year),
        queryFn: () => sourceFileService().getSourceFileSummary(usecase.id, year)
    });
    const [isDetailsDialogOpen, setDetailsDialogOpen] = useState(false);
    const headers: GridColDef[] = [
        {
            field: '',
            headerName: '',
            flex: 0.1,
            renderCell: () => (
                <>
                    <IconButton
                        aria-label="view"
                        aria-haspopup="true"
                        onClick={() => setDetailsDialogOpen(true)}
                    >
                        <MdOutlineVisibility />
                    </IconButton>
                </>
            )
        },
        {
            field: 'missingFiles',
            headerName: 'Missing',
            flex: 0.25
        },
        {
            field: 'filesWithErrors',
            headerName: 'Included with Errors',
            flex: 0.25
        },
        {
            field: 'filesWithoutErrors',
            headerName: 'Included without Errors',
            flex: 0.3
        },
        {
            field: 'lastUploadDate',
            headerName: 'Last Data File Uploaded',
            flex: 0.5,
            renderCell: (params: GridRenderCellParams<any, string>) => {
                if (params.value == null) {
                    return '';
                }
                return `${dateUtil().formatDate(params.value)}  ${
                    params.row.lastUploadBy ? '(' + params.row.lastUploadBy + ')' : ''
                }`;
            }
        },
        {
            field: 'lastProcessedDate',
            flex: 0.5,
            headerName: 'Last Data File Processing',
            renderCell: (params: GridRenderCellParams<any, string>) => {
                if (params.value == null) {
                    return '';
                }
                return `${dateUtil().formatDate(params.value)} ${
                    params.row.lastProcessedBy ? '(' + params.row.lastProcessedBy + ')' : ''
                }`;
            }
        }
    ];
    if (isLoading) return <>Loading...</>;
    const sourceFileSummary: ISourceFileSummary[] = data ? [data as ISourceFileSummary] : [];
    return (
        <>
            <DataTable
                columns={headers}
                rows={sourceFileSummary}
                rowIdColumn="missingFiles"
                loading={isLoading}
            />
            {isDetailsDialogOpen && (
                <SourceFileSummaryDetails
                    open={isDetailsDialogOpen}
                    onClose={() => setDetailsDialogOpen(false)}
                />
            )}
        </>
    );
}
