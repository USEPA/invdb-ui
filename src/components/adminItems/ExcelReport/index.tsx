import DisappearingAlert from '@/components/DisappearingAlert';
import Loading from '@/components/Loading';
import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import { AdminItemType } from '@/constants/AdminItemType';
import { QUERY_KEY } from '@/constants/QueryKey';
import { IExcelReport } from '@/models/IExcelReport';
import { adminService } from '@/services/adminService';
import { dimService } from '@/services/dimService';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

export default function AdminExcelReport({ queryEnabled }: { queryEnabled: boolean }) {
    const { isLoading, refetch } = useQuery({
        queryKey: QUERY_KEY.DIM_EXCEL_REPORT(),
        queryFn: () => dimService().getExcelReport(),
        enabled: false
    });
    const [isDisabled, setDisabled] = useState(false);
    const [id, setId] = useState<number>(0);
    const deleteItem = useMutation({
        mutationFn: async () => adminService().deleteItem(AdminItemType.excelReport, id),
        onError: (error) => {
            console.log(error);
            setDisabled(false);
            setMessage('Delete Excel Report errorred');
            setAlertType('error');
        },
        onSuccess: () => {
            setDisabled(false);
            setMessage('Delete Excel Report successful');
            setAlertType('success');
            refetch().then((res) => {
                setExcelReports(res.data ? (res.data as IExcelReport[]) : []);
            });
        }
    });
    const [excelReports, setExcelReports] = useState<IExcelReport[]>([]);
    const [message, setMessage] = useState('');
    const [alertType, setAlertType] = useState('success');

    useEffect(() => {
        if (queryEnabled) {
            refetch().then((res) => {
                setExcelReports(res.data ? (res.data as IExcelReport[]) : []);
            });
        }
    }, [queryEnabled]);
    const headers: GridColDef[] = [
        {
            field: 'reportName',
            headerName: 'Report',
            flex: 1
        },
        {
            field: 'filename',
            headerName: 'Filename',
            flex: 1
        },
        {
            field: 'id',
            headerName: '',
            flex: 1,
            renderCell: (params: GridRenderCellParams<any, number>) => (
                <>
                    <BaseButton
                        onClick={() => handleClick(params.value, 'modify')}
                        style={{ textTransform: 'none' }}
                    >
                        Modify
                    </BaseButton>
                    <BaseButton
                        onClick={() => handleClick(params.value, 'delete')}
                        style={{ textTransform: 'none' }}
                    >
                        Delete
                    </BaseButton>
                </>
            )
        }
    ];
    const handleClick = (id: number | undefined, operation: string) => {
        if (id) {
            setId(id);
            switch (operation) {
                case 'delete':
                    deleteItem.mutate();
                    break;
                default:
                    alert('not implemented');
                    break;
            }
        } else {
            alert('Id is undefined');
        }
    };
    if (isLoading) return <>Loading...</>;
    return (
        <>
            {isDisabled && <Loading />}
            <DataTable columns={headers} rows={excelReports} rowIdColumn="id" />;
            {message && (
                <DisappearingAlert message={message} severity={alertType} duration={6000} />
            )}
        </>
    );
}
