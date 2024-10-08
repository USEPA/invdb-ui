import DataTable from '@/components/base/DataTable';
import { QUERY_KEY } from '@/constants/QueryKey';
import { IDimReport } from '@/models/IDimReport';
import { IOnlineReportOutput } from '@/models/IOnlineReportOutput';
import { IOnlineReportRowRecord } from '@/models/IOnlineReportRowRecord';
import { IReportingYear } from '@/models/IReportingYear';
import { dimService } from '@/services/dimService';
import { onlineReportService } from '@/services/onlineReportService';
import { CircularProgress } from '@mui/material';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { RenderRowTitle } from '../RenderRowTitle';
import { RenderCellData } from '../RenderCellData';
import { renderYearValue } from './utils';

export default function EmissionsMMTYr({ ...props }: { [key: string]: any }) {
    const selectedReport: IDimReport = props.selectedReport;
    const reportRowRecords: IOnlineReportRowRecord[] = props.reportRowRecords;
    const year: number = props.year;
    const [pageLoading, setPageLoading] = useState(true);
    const yearsListData = useQuery({
        queryKey: QUERY_KEY.ONLINE_REPORT_YEARS(year),
        queryFn: () => dimService().getTimeSeries(year)
    }).data;
    const yearsList: IReportingYear[] = yearsListData ? yearsListData : [];
    const headers: GridColDef[] = [
        {
            field: 'rowTitle',
            headerName: selectedReport.reportRowsHeader,
            width: 404,
            // resizable: true, //requires pro version
            sortable: false,
            hideSortIcons: true,
            hideable: false,
            renderCell: RenderRowTitle
        }
    ];
    yearsList.forEach((reportYear) => {
        headers.push({
            field: reportYear.yearId + '',
            headerName: reportYear.year + '',
            width: 66,
            sortable: false,
            disableColumnMenu: true,
            hideable: !((reportYear.year - 1990) % 15 == 0 || reportYear.year > year - 7),
            renderCell: (params: GridRenderCellParams<any, string>) => {
                return RenderCellData(params, 'emissionsMap');
            }
        });
    });

    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.ONLINE_REPORT_EMISSIONSMMTYR(selectedReport.reportId),
        queryFn: () => onlineReportService().getEmissionsMMTYr(selectedReport.reportId)
    });
    useEffect(() => {
        setPageLoading(true);
        if (!isLoading && data) {
            const emissionsMMTYrRecords = data ? (data as IOnlineReportOutput[]) : [];
            // set emissions value into reportRowRecord
            emissionsMMTYrRecords.forEach((d) => {
                const record = reportRowRecords.find((rr) => rr.reportRowId === d.reportRowId);
                if (record) {
                    record.emissionsMap[d.reportOutputYearId + ''] = d.reportOutputValue;
                }
            });
            setPageLoading(false);
        }
    }, [data, isLoading]);
    if (pageLoading) {
        return <CircularProgress />;
    }
    renderYearValue(reportRowRecords);
    return (
        <>
            <h4 style={{ margin: '5px' }}>Report Title: {selectedReport.reportTitle}</h4>
            <DataTable
                columns={headers}
                rows={reportRowRecords}
                rowIdColumn="reportRowId"
                loading={isLoading}
                customStyle={{ maxHeight: '700px', overflowY: 'auto' }}
            />
        </>
    );
}
