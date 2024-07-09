import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReport } from '@/models/IDimReport';
import { dimService } from '@/services/dimService';

import Checkbox from '@mui/material/Checkbox';
import { GridColDef, GridRenderCellParams, GridValueFormatterParams } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useRef, useState } from 'react';
import OnlineReportDownload from '../Download';
import OnlineReportErrorLog from '../ErrorLog';
import { dateUtil } from '@/utils/dateUtil';
import OnlineReportDelete from '../Delete';

const label = { inputProps: { 'aria-label': 'Select DimReport' } };

export default function OnlineReportDisplay() {
    const { usecase, year } = useYearUsecase();
    const [isErrorDialogOpen, setErrorDialogOpen] = useState(false);
    const selectedDimReportIds = useRef<number[]>([]);
    const errorLogDimReport = useRef<IDimReport>();
    const headers: GridColDef[] = [
        {
            field: 'key',
            headerName: '',
            width: 7,
            renderCell: (params: GridRenderCellParams) => (
                <>
                    <Checkbox
                        {...label}
                        onChange={(event) => handleChange(params.row.DimReportId, event)}
                    />
                </>
            )
        },
        {
            field: 'OnlineReportName',
            headerName: 'OnlineReport Name',
            flex: 1
        },
        {
            field: 'loadedDate',
            headerName: 'Loaded',
            flex: 0.75,
            valueFormatter: (params: GridValueFormatterParams<string>) => {
                if (params.value == null) {
                    return '';
                }
                return dateUtil().formatDate(params.value);
            }
        },
        { field: 'loadedBy', headerName: 'Loaded By', flex: 0.75 },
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
                            View Errors
                        </BaseButton>
                    )}
                </>
            )
        },
        {
            field: 'processedDate',
            headerName: 'Processed',
            flex: 0.75,
            valueFormatter: (params: GridValueFormatterParams<string>) => {
                if (params.value == null) {
                    return '';
                }
                return dateUtil().formatDate(params.value);
            }
        },
        { field: 'attachmentName', headerName: 'File Name', flex: 1 }
    ];
    const handleChange = (DimReportId: number, event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.checked) {
            selectedDimReportIds.current.push(DimReportId);
        } else {
            const index = selectedDimReportIds.current.findIndex((a) => a === DimReportId);
            if (index >= 0) selectedDimReportIds.current.splice(index, 1);
        }
    };
    const handleViewError = (DimReport: IDimReport) => {
        errorLogDimReport.current = DimReport;
        setErrorDialogOpen(true);
    };
    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.DIM_REPORTS(),
        queryFn: () => dimService().getDimReports(usecase.id, year)
    });
    if (isLoading) return <>Loading...</>;
    const DimReports: IDimReport[] = data ? (data as IDimReport[]) : [];
    return (
        <>
            <DataTable
                key={DimReports.length}
                columns={headers}
                rows={DimReports}
                rowIdColumn="DimReportId"
            />
            {DimReports.length > 0 && (
                <div
                    style={{
                        padding: '10px'
                    }}
                >
                    <OnlineReportDelete ids={selectedDimReportIds.current} />
                    <OnlineReportDownload ids={selectedDimReportIds.current} />
                </div>
            )}
            {isErrorDialogOpen && errorLogDimReport.current && (
                <OnlineReportErrorLog
                    OnlineReport={errorLogDimReport.current}
                    open={isErrorDialogOpen}
                    onClose={() => setErrorDialogOpen(false)}
                />
            )}
        </>
    );
}
