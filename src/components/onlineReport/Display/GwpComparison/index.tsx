import DataTable from '@/components/base/DataTable';
import { QUERY_KEY } from '@/constants/QueryKey';
import { IDimReport } from '@/models/IDimReport';
import { IOnlineReportGwpComparison } from '@/models/IOnlineReportGwpComparison';
import { onlineReportService } from '@/services/onlineReportService';
import { CircularProgress } from '@mui/material';
import { GridColDef, GridColumnGroupingModel } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { getFormattedValue, initializeGwpComparisonRecords } from './utils';
import OnlineReportDownload from '../../Download';

export default function GwpComparison({ ...props }: { [key: string]: any }) {
    const selectedReport: IDimReport = props.selectedReport;
    const [pageLoading, setPageLoading] = useState(true);
    const [gwpComparisonRecords, setGwpComparisonRecords] = useState<IOnlineReportGwpComparison[]>(
        () => initializeGwpComparisonRecords(props.reportRowRecords)
    );
    const { data, isLoading } = useQuery({
        queryKey: QUERY_KEY.ONLINE_REPORT_GWP_COMPARISION(selectedReport.reportId),
        queryFn: () => onlineReportService().getGwpComparisonData(selectedReport.reportId)
    });
    useEffect(() => {
        if (!isLoading && data) {
            data.forEach((d) => {
                const record = gwpComparisonRecords.find((r) => d.reportRowId === r.reportRowId);
                if (record) {
                    record.firstGwp = d.firstGwp;
                    record.firstPercent = d.firstPercent;
                    record.firstAbsolute = d.firstAbsolute;
                    record.secondGwp = d.secondGwp;
                    record.secondPercent = d.secondPercent;
                    record.secondAbsolute = d.secondAbsolute;
                }
            });
            setGwpComparisonRecords(gwpComparisonRecords);
            setPageLoading(false);
        }
    }, [isLoading, data]);
    if (pageLoading) {
        return <CircularProgress />;
    }
    const headers: GridColDef[] = [
        {
            field: 'rowTitle',
            headerName: selectedReport.reportRowsHeader,
            width: 404,
            sortable: false,
            hideSortIcons: true,
            hideable: false
        },
        {
            field: 'firstGwp',
            headerName: 'GWP',
            sortable: false,
            hideSortIcons: true,
            hideable: false,
            flex: 1,
            valueGetter: (value, row, column) => getFormattedValue(value, column.field)
        },
        {
            field: 'firstPercent',
            headerName: '%',
            sortable: false,
            hideSortIcons: true,
            hideable: false,
            flex: 1,
            valueGetter: (value, row, column) => getFormattedValue(value, column.field)
        },
        {
            field: 'firstAbsolute',
            headerName: 'absolute',
            sortable: false,
            hideSortIcons: true,
            hideable: false,
            flex: 1,
            valueGetter: (value, row, column) => getFormattedValue(value, column.field)
        },
        {
            field: 'secondGwp',
            headerName: 'GWP',
            sortable: false,
            hideSortIcons: true,
            hideable: false,
            flex: 1,
            valueGetter: (value, row, column) => getFormattedValue(value, column.field)
        },
        {
            field: 'secondPercent',
            headerName: '%',
            sortable: false,
            hideSortIcons: true,
            hideable: false,
            flex: 1,
            valueGetter: (value, row, column) => getFormattedValue(value, column.field)
        },
        {
            field: 'secondAbsolute',
            headerName: 'absolute',
            sortable: false,
            hideSortIcons: true,
            hideable: false,
            flex: 1,
            valueGetter: (value, row, column) => getFormattedValue(value, column.field)
        }
    ];
    const columnGroupingModel: GridColumnGroupingModel = [
        {
            groupId: 'AR5 with feedback',
            children: [{ field: 'firstGwp' }]
        },
        {
            groupId: 'ar5f_diff',
            headerName: 'Difference to AR5 (%)',
            children: [{ field: 'firstPercent' }, { field: 'firstAbsolute' }]
        },
        {
            groupId: 'AR6',
            children: [{ field: 'secondGwp' }]
        },
        {
            groupId: 'ar6_diff',
            headerName: 'Difference to AR5 (%)',
            children: [{ field: 'secondPercent' }, { field: 'secondAbsolute' }]
        }
    ];
    return (
        <>
            <OnlineReportDownload
                data={gwpComparisonRecords}
                headers={headers}
                groupHeaders={columnGroupingModel}
                downloadFileName={props.downloadFileName}
            />
            <DataTable
                columns={headers}
                rows={gwpComparisonRecords}
                rowIdColumn="reportRowId"
                loading={isLoading}
                columnGroupingModel={columnGroupingModel}
                customStyle={{ maxHeight: '700px', overflowY: 'auto' }}
            />
        </>
    );
}
