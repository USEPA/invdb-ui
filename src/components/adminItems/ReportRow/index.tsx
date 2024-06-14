import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimEmissionsQcLoadTarget } from '@/models/IDimEmissionsQcLoadTarget';
import { dimService } from '@/services/dimService';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';

export default function AdminReportRow() {
    const { usecase, year } = useYearUsecase();
    const dimReport = useQuery({
        queryKey: QUERY_KEY.DIM_REPORTS(),
        queryFn: () => dimService().getReports()
    });
    const dimReportRow = useQuery({
        queryKey: QUERY_KEY.DIM_REPORT_ROWS(),
        queryFn: (reportId: number) => dimService().getReportRows(reportId)
    })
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
            flex: 0.5
        },
        {
            field: 'reportRowId',
            headerName: 'Query',
            flex: 1,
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
    return (
        <>
            <DataTable
                columns={headers}
                rows={emissionsQcLoadTargets}
                rowIdColumn="emissionsQcLoadTargetId"
            />
        </>
    );
}
