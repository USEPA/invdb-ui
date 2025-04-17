import DataTable from '@/components/base/DataTable';
import { QUERY_KEY } from '@/constants/QueryKey';
import { IDimReport } from '@/models/IDimReport';
import { IOnlineReportOutput } from '@/models/IOnlineReportOutput';
import { IOnlineReportRowRecord } from '@/models/IOnlineReportRowRecord';
import { IReportingYear } from '@/models/IReportingYear';
import { onlineReportService } from '@/services/onlineReportService';
import { CircularProgress } from '@mui/material';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { RenderCellData } from '../RenderCellData';
import { RenderRowTitle } from '../RenderRowTitle';
import { getFormattedValue } from './utils';
import OnlineReportDownload from '../../Download';
import { constructFlattenedData } from '../util';

export default function EmissionsKilotonYr({ ...props }: { [key: string]: any }) {
    const selectedReport: IDimReport = props.selectedReport;
    const reportRowRecords: IOnlineReportRowRecord[] = props.reportRowRecords;
    const recordMapField = props.recordMapField;
    const year: number = props.year;
    const yearsList: IReportingYear[] = props.yearsList;
    const [pageLoading, setPageLoading] = useState(true);
    const [isKtYrDataGenerated, setKtYrDataGenerated] = useState(false);
    const [flattenedData, setFlattenedData] = useState<{ [key: string]: any }[]>([]);

    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.ONLINE_REPORT_EMISSIONSKTYR(selectedReport.reportId),
        queryFn: () => onlineReportService().getEmissionsKtYr(selectedReport.reportId)
    });
    useEffect(() => {
        if (!isLoading && data) {
            const emissionsKTYrRecords = data ? (data as IOnlineReportOutput[]) : [];
            // set emissions value into reportRowRecord
            if (emissionsKTYrRecords.length > 0) {
                setKtYrDataGenerated(true);
                // if (reportRowRecords[0].emissionsKtYrMap.size <= 0) {
                emissionsKTYrRecords.forEach((d) => {
                    const record = reportRowRecords.find((rr) => rr.reportRowId === d.reportRowId);
                    if (record) {
                        record[recordMapField].set(d.reportOutputYearId + '', d.reportOutputValue);
                    }
                });
                // }
            } else {
                setKtYrDataGenerated(false);
            }
            setFlattenedData(constructFlattenedData(reportRowRecords, recordMapField));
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
            field: reportYear.yearId + '',
            headerName: reportYear.year + '',
            width: 66,
            sortable: false,
            disableColumnMenu: true,
            hideable: !((reportYear.year - 1990) % 15 == 0 || reportYear.year > year - 7),
            renderCell: (params: GridRenderCellParams<any, string>) => {
                const value = params.row[recordMapField].get(reportYear.yearId + '');
                const formattedValue = getFormattedValue(value);
                return RenderCellData(params.row, value, formattedValue);
            }
        });
    });
    return (
        <>
            <OnlineReportDownload
                data={flattenedData}
                headers={headers}
                downloadFileName={props.downloadFileName}
            />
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
