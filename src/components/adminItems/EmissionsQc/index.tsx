import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimEmissionsQcLoadTarget } from '@/models/IDimEmissionsQcLoadTarget';
import { adminService } from '@/services/adminService';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import ModifyQueryAction from './ModifyQueryAction';
import DisappearingAlert from '@/components/DisappearingAlert';
import { MdReorder } from 'react-icons/md';
import IconButton from '@mui/material/IconButton';
import { AlertType } from '@/constants/AlertType';

export default function AdminEmissionsQc({ queryEnabled }: { queryEnabled: boolean }) {
    const { usecase, year } = useYearUsecase();
    const { refetch, isLoading } = useQuery({
        queryKey: QUERY_KEY.DIM_EMISSIONSQC_LOAD_TARGET(usecase.id, year),
        queryFn: () => adminService().getEmissionsQcLoadTarget(usecase.id, year),
        enabled: false
    });
    const [selectedReportId, setSelectedReportId] = useState<number>(0);
    const [selectedReportRowId, setSelectedReportRowId] = useState<number>(0);
    const [selectedEmissionQcId, setSelectedEmissionsQcId] = useState<number>(0);
    const [message, setMessage] = useState('');
    const [alertType, setAlertType] = useState<AlertType>('success');
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [updateQueryOpen, setUpdateQueryOpen] = useState(false);
    const [emissionsQcLoadTargets, setEmissionsQcLoadTargets] = useState<
        IDimEmissionsQcLoadTarget[]
    >([]);
    useEffect(() => {
        if (queryEnabled) {
            refetch().then((res) => {
                setEmissionsQcLoadTargets(
                    res.data ? (res.data as IDimEmissionsQcLoadTarget[]) : []
                );
            });
        }
    }, [queryEnabled]);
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
            field: '',
            headerName: 'Actions',
            flex: 0.25,
            renderCell: (params: GridRenderCellParams<any, number>) => (
                <div>
                    <IconButton
                        aria-label="menu"
                        aria-haspopup="true"
                        onClick={(event: React.MouseEvent<HTMLButtonElement>) =>
                            handleQuery(
                                event,
                                params.row.reportRowId,
                                params.row.reportId,
                                params.row.emissionsQcLoadTargetId
                            )
                        }
                    >
                        <MdReorder />
                    </IconButton>
                    <Menu
                        id="basic-menu"
                        anchorEl={anchorEl}
                        open={Boolean(anchorEl)}
                        onClose={handleClose}
                    >
                        <MenuItem>
                            <BaseButton
                                onClick={() => {
                                    setUpdateQueryOpen(true);
                                }}
                                style={{ textTransform: 'none' }}
                            >
                                Update Query
                            </BaseButton>
                        </MenuItem>
                    </Menu>
                </div>
            )
        }
    ];
    const handleQuery = (
        event: React.MouseEvent<HTMLButtonElement>,
        reportRowId: number,
        reportId: number,
        emissionsQcId: number
    ) => {
        setAnchorEl(event.currentTarget);
        setSelectedReportId(reportId);
        setSelectedReportRowId(reportRowId);
        setSelectedEmissionsQcId(emissionsQcId);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };
    const handleCloseMenuItem = (message = '', alertType: AlertType = '') => {
        handleClose();
        setMessage(message);
        setAlertType(alertType);
        if (alertType === 'error') {
            return;
        }
    };
    const handleQueryUpdate = (message: string, alertType: AlertType) => {
        handleCloseMenuItem(message, alertType);
        setUpdateQueryOpen(false);
    };
    if (isLoading) return <>Loading...</>;
    return (
        <>
            <DataTable
                columns={headers}
                rows={emissionsQcLoadTargets}
                rowIdColumn="emissionsQcLoadTargetId"
            />
            {message && (
                <DisappearingAlert message={message} severity={alertType} duration={6000} />
            )}
            {updateQueryOpen && (
                <ModifyQueryAction
                    isOpen={updateQueryOpen}
                    emissionsQcId={selectedEmissionQcId}
                    reportId={selectedReportId}
                    reportRowId={selectedReportRowId}
                    onClose={handleQueryUpdate}
                />
            )}
        </>
    );
}
