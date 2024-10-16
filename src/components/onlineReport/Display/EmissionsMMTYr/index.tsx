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
import { useEffect, useRef, useState } from 'react';
import { RenderCellData } from '../RenderCellData';
import { RenderRowTitle } from '../RenderRowTitle';
import { renderYearValue } from './utils';

export default function EmissionsMMTYr({ ...props }: { [key: string]: any }) {
    const selectedReport: IDimReport = props.selectedReport;
    const reportRowRecords: IOnlineReportRowRecord[] = props.reportRowRecords;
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
                return RenderCellData(params, 'emissionsMap');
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
            // set emissions value into reportRowRecord
            if (emissionsMMTYrRecords.length > 0) {
                startYr.current = emissionsMMTYrRecords[0].startYear + '';
                endYr.current = emissionsMMTYrRecords[0].endYear + '';
                emissionsMMTYrRecords.forEach((d) => {
                    const record = reportRowRecords.find((rr) => rr.reportRowId === d.reportRowId);
                    if (record) {
                        record.emissionsMap[d.reportOutputYearId + ''] = d.reportOutputValue;
                        if (
                            !Object.prototype.hasOwnProperty.call(
                                record.emissionsMap,
                                'startToEndPercent'
                            )
                        ) {
                            record.emissionsMap['startToEndPercent'] =
                                d.startToEndPercent === null || d.startToEndPercent === undefined
                                    ? d.startToEndPercent
                                    : d.startToEndPercent + '%'; // Add key-value pair if it doesn't exist
                        }
                        if (
                            !Object.prototype.hasOwnProperty.call(
                                record.emissionsMap,
                                'endYrAllEmissionsPercent'
                            )
                        ) {
                            record.emissionsMap['endYrAllEmissionsPercent'] =
                                d.endYrAllEmissionsPercent === null ||
                                d.endYrAllEmissionsPercent === undefined
                                    ? d.endYrAllEmissionsPercent
                                    : d.endYrAllEmissionsPercent + '%'; // Add key-value pair if it doesn't exist
                        }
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
        width: 66,
        sortable: false,
        disableColumnMenu: true,
        renderCell: (params: GridRenderCellParams<any, string>) => {
            return RenderCellData(params, 'emissionsMap');
        }
    });
    headers.push({
        field: 'endYrAllEmissionsPercent',
        headerName: `${endYr.current} Percent of Total`,
        width: 66,
        sortable: false,
        disableColumnMenu: true,
        renderCell: (params: GridRenderCellParams<any, string>) => {
            return RenderCellData(params, 'emissionsMap');
        }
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
