import { IDimReport } from '@/models/IDimReport';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { QUERY_KEY } from '@/constants/QueryKey';
import { onlineReportService } from '@/services/onlineReportService';
import { useEffect, useState } from 'react';
import { IOnlineReportRowRecord } from '@/models/IOnlineReportRowRecord';
import { CircularProgress } from '@mui/material';
import DataTable from '@/components/base/DataTable';
import { renderYearValue } from './utils';
import { RenderRowTitle } from '../RenderRowTitle';
import { IReportingYear } from '@/models/IReportingYear';
import { RenderCellData } from '../RenderCellData';
import { IOnlineReportOutput } from '@/models/IOnlineReportOutput';

export default function EmissionsKilotonYr({ ...props }: { [key: string]: any }) {
    const selectedReport: IDimReport = props.selectedReport;
    const reportRowRecords: IOnlineReportRowRecord[] = props.reportRowRecords;
    const year: number = props.year;
    const yearsList: IReportingYear[] = props.yearsList;
    const [pageLoading, setPageLoading] = useState(true);
    const [isKtYrDataGenerated, setKtYrDataGenerated] = useState(false);

    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.ONLINE_REPORT_EMISSIONSKTYR(selectedReport.reportId),
        queryFn: () => onlineReportService().getEmissionsKtYr(selectedReport.reportId)
    });
    useEffect(() => {
        if (!isLoading && data) {
            const emissionsKTYrRecords = data ? (data as IOnlineReportOutput[]) : [];
            // set emissions value into reportRowRecord
            if (emissionsKTYrRecords.length > 0) {
                emissionsKTYrRecords.forEach((d) => {
                    const record = reportRowRecords.find((rr) => rr.reportRowId === d.reportRowId);
                    if (record) {
                        record.emissionsKtYrMap[d.reportOutputYearId + 'KtYr'] =
                            d.reportOutputValue;
                    }
                });
                setKtYrDataGenerated(true);
            } else {
                setKtYrDataGenerated(false);
            }
            setPageLoading(false);
        }
    }, [data, isLoading]);
    if (pageLoading) {
        return <CircularProgress />;
    }
    if (!isKtYrDataGenerated) {
        return (
            <h5>
                Looks like Emissions Kiloton/Yr data for report <i>{selectedReport.reportName}</i>{' '}
                is not yet generated. Please click on 'Refresh Report' button.
            </h5>
        );
    }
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
            field: reportYear.yearId + 'KtYr',
            headerName: reportYear.year + '',
            width: 66,
            sortable: false,
            disableColumnMenu: true,
            hideable: !((reportYear.year - 1990) % 15 == 0 || reportYear.year > year - 7),
            renderCell: (params: GridRenderCellParams<any, string>) => {
                return RenderCellData(params, 'emissionsKtYrMap');
            }
        });
    });
    renderYearValue(reportRowRecords);
    return (
        <>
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
