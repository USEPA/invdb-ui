import DataTable from '@/components/base/DataTable';
import { QUERY_KEY } from '@/constants/QueryKey';
import { IDimReport } from '@/models/IDimReport';
import { IOnlineReportOutput } from '@/models/IOnlineReportOutput';
import { IOnlineReportRowRecord } from '@/models/IOnlineReportRowRecord';
import { IReportingYear } from '@/models/IReportingYear';
import { onlineReportService } from '@/services/onlineReportService';
import CircularProgress from '@mui/material/CircularProgress';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import { RenderCellData } from '../RenderCellData';
import { RenderRowTitle } from '../RenderRowTitle';
import { getFormattedValue } from './utils';
import OnlineReportDownload from '../../Download';

export default function EmissionsMMTYr({ ...props }: { [key: string]: any }) {
    const selectedReport: IDimReport = props.selectedReport;
    const reportRowRecords: IOnlineReportRowRecord[] = props.reportRowRecords;
    const recordMapField = props.recordMapField;
    const year: number = props.year;
    const startYr = useRef('');
    const endYr = useRef('');
    const yearsList: IReportingYear[] = props.yearsList;
    const [pageLoading, setPageLoading] = useState(true);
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

    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.ONLINE_REPORT_EMISSIONSMMTYR(selectedReport.reportId),
        queryFn: () => onlineReportService().getEmissionsMMTYr(selectedReport.reportId)
    });
    useEffect(() => {
        if (!isLoading && data) {
            const emissionsMMTYrRecords = data ? (data as IOnlineReportOutput[]) : [];
            // set emissions value into reportRowRecord. You don't want to perform below
            // code if the emissionsMap is already populated. This to avoid unnecessary
            // re-initializing of map when moving between tabs.
            if (emissionsMMTYrRecords.length > 0) {
                //} && reportRowRecords[0].emissionsMap.size <= 0) {
                startYr.current = emissionsMMTYrRecords[0].startYear + '';
                endYr.current = emissionsMMTYrRecords[0].endYear + '';
                emissionsMMTYrRecords.forEach((d) => {
                    const record = reportRowRecords.find((rr) => rr.reportRowId === d.reportRowId);
                    if (record) {
                        record[recordMapField].set(d.reportOutputYearId + '', d.reportOutputValue);
                        record[recordMapField].set(
                            'startToEndPercent',
                            d.startToEndPercent === null || d.startToEndPercent === undefined
                                ? d.startToEndPercent
                                : d.startToEndPercent + '%'
                        );
                        record[recordMapField].set(
                            'endYrAllEmissionsPercent',
                            d.endYrAllEmissionsPercent === null ||
                                d.endYrAllEmissionsPercent === undefined
                                ? d.endYrAllEmissionsPercent
                                : d.endYrAllEmissionsPercent + '%'
                        );
                    }
                });
            }
            setPageLoading(false);
        }
    }, [data, isLoading]);
    if (pageLoading) {
        return <CircularProgress />;
    }
    headers.push({
        field: 'startToEndPercent',
        headerName: `Percent Change Since ${startYr.current}`,
        sortable: false,
        disableColumnMenu: true,
        renderCell: (params: GridRenderCellParams<any, string>) => {
            return RenderCellData(params.row, params.row[recordMapField].get('startToEndPercent'));
        }
    });
    headers.push({
        field: 'endYrAllEmissionsPercent',
        headerName: `${endYr.current} Percent of Total`,
        sortable: false,
        disableColumnMenu: true,
        renderCell: (params: GridRenderCellParams<any, string>) => {
            return RenderCellData(
                params.row,
                params.row[recordMapField].get('endYrAllEmissionsPercent')
            );
        }
    });
    return (
        <>
            {/* <Grid2 container spacing={2}>
                <Grid2
                    style={{ display: 'flex', justifyContent: 'flex-end' }}
                    size={{ xs: 12 }}
                    component="div"
                > */}
            <OnlineReportDownload
                recordMapField={recordMapField}
                reportRowRecords={reportRowRecords}
                headers={headers}
                downloadFileName={props.downloadFileName}
            />
            {/* </Grid2>
            </Grid2> */}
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
