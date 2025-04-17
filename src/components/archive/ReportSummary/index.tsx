import DataTable from '@/components/base/DataTable';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IArchiveObject } from '@/models/IArchiveObject';
import { IReport } from '@/models/IReport';
import { reportService } from '@/services/reportService';
import { dateUtil } from '@/utils/dateUtil';
import Checkbox from '@mui/material/Checkbox';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';

const label = { inputProps: { 'aria-label': 'Select Report' } };

export default function ReportSummary({
    selectedObjects
}: {
    selectedObjects: React.RefObject<IArchiveObject[]>;
}) {
    const { usecase, year } = useYearUsecase();
    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.REPORTS(usecase.id, year),
        queryFn: () => reportService().getReports(usecase.id, year)
    });
    const headers: GridColDef[] = [
        {
            field: 'key',
            headerName: '',
            width: 7,
            renderCell: (params: GridRenderCellParams) => (
                <>
                    <Checkbox {...label} onChange={(event) => handleChange(params.row, event)} />
                </>
            )
        },
        { field: 'attachmentName', headerName: 'File Name', flex: 1 },
        {
            field: 'loadedDate',
            headerName: 'Last Uploaded',
            flex: 0.5,
            renderCell: (params: GridRenderCellParams<any, string>) => {
                if (params.value == null) {
                    return '';
                }
                return `${dateUtil().formatDate(params.value)}  ${
                    params.row.loadedBy ? '(' + params.row.loadedBy + ')' : ''
                }`;
            }
        },
        {
            field: 'processedDate',
            headerName: 'Last Report Processing',
            flex: 0.5,
            renderCell: (params: GridRenderCellParams<any, string>) => {
                if (params.value == null) {
                    return '';
                }
                return `${dateUtil().formatDate(params.value)}  ${
                    params.row.processedBy ? '(' + params.row.processedBy + ')' : ''
                }`;
            }
        }
    ];
    const handleChange = (report: IReport, event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.checked) {
            selectedObjects.current?.push({
                objectType: 'report',
                objectName: report.attachmentName,
                objectAttachmentId: report.reportId
            });
        } else {
            const index = selectedObjects.current?.findIndex(
                (a) => a.objectAttachmentId === report.reportId
            );
            if (index && index >= 0) selectedObjects.current?.splice(index, 1);
        }
    };
    if (isLoading) return <>Loading...</>;
    const reports: IReport[] = data ? (data as IReport[]) : [];
    return (
        <>
            <DataTable columns={headers} rows={reports} rowIdColumn="reportId" />
        </>
    );
}
