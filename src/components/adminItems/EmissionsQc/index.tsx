import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimEmissionsQcLoadTarget } from '@/models/IDimEmissionsQcLoadTarget';
import { adminService } from '@/services/adminService';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

export default function AdminEmissionsQc() {
    const { usecase, year } = useYearUsecase();
    const { data, isLoading } = useQuery({
        queryKey: QUERY_KEY.DIM_EMISSIONSQC_LOAD_TARGET(usecase.id, year),
        queryFn: () => adminService().getEmissionsQcLoadTarget(usecase.id, year)
    });
    const [openReportRow, setOpenReportRow] = useState(false);
    const headers: GridColDef[] = [
        {
            field: 'sourceName',
            headerName: 'Source Name',
            flex: 0.5
        },
        {
            field: 'targetTab',
            headerName: 'Target Tab',
            flex: 0.5
        },
        {
            field: 'rowTitleCell',
            headerName: 'Row Title Cell',
            flex: 0.5
        },
        {
            field: 'anticipatedRowTitle',
            headerName: 'Anticipated Row Title',
            flex: 0.5
        },
        {
            field: 'dataRef1990',
            headerName: 'Data Ref 1990',
            flex: 0.5
        },
        {
            field: 'emissionParameters',
            headerName: 'Emission Parameters',
            flex: 1,
            renderCell: (
                params: GridRenderCellParams<
                    any,
                    {
                        [key: string]: string;
                    }
                >
            ) => (
                <>
                    <ul>
                        {params.value &&
                            Object.entries(params.value).map(([key, value], index) => (
                                <li key={`${index}loc`}>
                                    <i>{key}</i>: {value}
                                </li>
                            ))}
                    </ul>
                </>
            )
        },
        {
            field: 'reportRowId',
            headerName: 'Query',
            flex: 0.25,
            renderCell: (params: GridRenderCellParams<any, number>) => (
                <>
                    <BaseButton
                        onClick={() => handleQuery(params.value)}
                        style={{ textTransform: 'none' }}
                    >
                        ...
                    </BaseButton>
                </>
            )
        }
    ];
    const handleQuery = (reportRowId: number | undefined) => {
        alert('report row id: ' + reportRowId);
    };
    if (isLoading) return <>Loading...</>;
    const emissionsQcLoadTargets: IDimEmissionsQcLoadTarget[] = data
        ? (data as IDimEmissionsQcLoadTarget[])
        : [];
    const closeReportRowDialog = () => {
        setOpenReportRow(false);
    };
    return (
        <>
            <DataTable
                columns={headers}
                rows={emissionsQcLoadTargets}
                rowIdColumn="emissionsQcLoadTargetId"
            />
            <Dialog
                open={openReportRow}
                onClose={closeReportRowDialog}
                scroll="paper"
                aria-labelledby="alert-dialog-title"
                maxWidth="lg"
                fullWidth
            >
                <DialogTitle id="alert-dialog-title">Report Row</DialogTitle>
                <DialogContent>
                    
                </DialogContent>
                <DialogActions>
                    <BaseButton onClick={handleQuery}>Download</BaseButton>
                    <BaseButton onClick={closeReportRowDialog}>Cancel</BaseButton>
                </DialogActions>
            </Dialog>
        </>
    );
}
