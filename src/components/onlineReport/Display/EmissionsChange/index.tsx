import DataTable from '@/components/base/DataTable';
import { QUERY_KEY } from '@/constants/QueryKey';
import { IDimReport } from '@/models/IDimReport';
import { IOnlineReportEmissionChangeOutput } from '@/models/IOnlineReportEmissionChangeOutput';
import { IOnlineReportRowRecord } from '@/models/IOnlineReportRowRecord';
import { onlineReportService } from '@/services/onlineReportService';
import { CircularProgress } from '@mui/material';
import { GridColDef, GridColumnGroupingModel } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import { RenderRowTitle } from '../RenderRowTitle';
import { getGridColDef } from './utils';
import OnlineReportDownload from '../../Download';
import { constructFlattenedData } from '../util';

export default function EmissionsChange({ ...props }: { [key: string]: any }) {
    const selectedReport: IDimReport = props.selectedReport;
    const reportRowRecords: IOnlineReportRowRecord[] = props.reportRowRecords;
    const recordMapField = props.recordMapField;
    const [pageLoading, setPageLoading] = useState(true);
    const [isEcDataGenerated, setEcDataGenerated] = useState(false);
    const startToEndYr = useRef('');
    const startToMidYr = useRef('');
    const midToEndYr = useRef('');
    const prevToEndYr = useRef('');
    const endYr = useRef('');
    const [flattenedData, setFlattenedData] = useState<{ [key: string]: any }[]>([]);
    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.ONLINE_REPORT_EMISSIONSCHNG(selectedReport.reportId),
        queryFn: () => onlineReportService().getEmissionsChange(selectedReport.reportId)
    });
    useEffect(() => {
        if (!isLoading && data) {
            const emissionsChangeRecords = data
                ? (data as IOnlineReportEmissionChangeOutput[])
                : [];
            if (emissionsChangeRecords.length > 0) {
                setEcDataGenerated(true);
                const emissionsChangeRecord = emissionsChangeRecords[0];
                const startYear = emissionsChangeRecord.startYear;
                const midYear = emissionsChangeRecord.midYear;
                const endYear = emissionsChangeRecord.endYear;
                const prevYear = endYear - 1;
                startToEndYr.current = `${startYear}-${endYear}`;
                startToMidYr.current = `${startYear}-${midYear}`;
                midToEndYr.current = `${midYear}-${endYear}`;
                prevToEndYr.current = `${prevYear}-${endYear}`;
                endYr.current = `${endYear}`;

                // if (reportRowRecords[0].emissionsChangeMap.size <= 0) {
                // set emissions value into reportRowRecord
                emissionsChangeRecords.forEach((ecr) => {
                    const record = reportRowRecords.find(
                        (rr) => rr.reportRowId === ecr.reportRowId
                    );
                    if (record) {
                        Object.keys(ecr).forEach((key) => {
                            record[recordMapField].set(
                                key as keyof IOnlineReportEmissionChangeOutput,
                                ecr[key]
                            );
                        });
                    }
                });
                // }
            } else {
                setEcDataGenerated(false);
            }
            setFlattenedData(constructFlattenedData(reportRowRecords, recordMapField));
            setPageLoading(false);
        }
    }, [data, isLoading]);
    if (pageLoading) {
        return <CircularProgress />;
    }
    if (!isEcDataGenerated) {
        return (
            <h5>
                Looks like Emissions Change data for report <i>{selectedReport.reportName}</i> is
                not yet generated. Please click on 'Refresh Report' button.
            </h5>
        );
    }
    const headers: GridColDef[] = [
        {
            field: 'rowTitle',
            headerName: selectedReport.reportRowsHeader,
            width: 404,
            sortable: false,
            hideSortIcons: true,
            hideable: false,
            renderCell: RenderRowTitle
        },
        getGridColDef('startToMidAbsolute', 'Absolute'),
        getGridColDef('startToMidPercent', 'Percent'),
        getGridColDef('startToEndAbsolute', 'Absolute'),
        getGridColDef('startToEndPercent', 'Percent'),
        getGridColDef('midToEndAbsolute', 'Absolute'),
        getGridColDef('midToEndPercent', 'Percent'),
        getGridColDef('prevToEndAbsolute', 'Absolute'),
        getGridColDef('prevToEndPercent', 'Percent'),
        getGridColDef('startToMidOfTotalPercent', startToMidYr.current),
        getGridColDef('startToEndOfTotalPercent', startToEndYr.current),
        getGridColDef('midToEndOfTotalPercent', midToEndYr.current),
        getGridColDef('prevToEndOfTotalPercent', prevToEndYr.current),
        getGridColDef('startToMidOfGasPercent', startToMidYr.current),
        getGridColDef('startToEndOfGasPercent', startToEndYr.current),
        getGridColDef('midToEndOfGasPercent', midToEndYr.current),
        getGridColDef('prevToEndOfGasPercent', prevToEndYr.current),
        getGridColDef('endYrGasPercent', 'Gas'),
        getGridColDef('endYrAllEmissionsPercent', 'All Emissions')
    ];
    const columnGroupingModel: GridColumnGroupingModel = [
        {
            groupId: 'Change from',
            children: [
                {
                    groupId: startToMidYr.current,
                    children: [{ field: 'startToMidAbsolute' }, { field: 'startToMidPercent' }]
                },
                {
                    groupId: startToEndYr.current,
                    children: [{ field: 'startToEndAbsolute' }, { field: 'startToEndPercent' }]
                },
                {
                    groupId: midToEndYr.current,
                    children: [{ field: 'midToEndAbsolute' }, { field: 'midToEndPercent' }]
                },
                {
                    groupId: prevToEndYr.current,
                    children: [{ field: 'prevToEndAbsolute' }, { field: 'prevToEndPercent' }]
                }
            ]
        },
        {
            groupId: 'Percent of Increase',
            children: [
                {
                    groupId: 'Of Total',
                    children: [
                        { field: 'startToMidOfTotalPercent' },
                        { field: 'startToEndOfTotalPercent' },
                        { field: 'midToEndOfTotalPercent' },
                        { field: 'prevToEndOfTotalPercent' }
                    ]
                },
                {
                    groupId: 'Of Gas',
                    children: [
                        { field: 'startToMidOfGasPercent' },
                        { field: 'startToEndOfGasPercent' },
                        { field: 'midToEndOfGasPercent' },
                        { field: 'prevToEndOfGasPercent' }
                    ]
                },
                {
                    groupId: `${endYr.current} Percent of`,
                    children: [{ field: 'endYrGasPercent' }, { field: 'endYrAllEmissionsPercent' }]
                }
            ]
        }
    ];
    return (
        <>
            <OnlineReportDownload
                data={flattenedData}
                headers={headers}
                groupHeaders={columnGroupingModel}
                downloadFileName={props.downloadFileName}
            />
            <DataTable
                columns={headers}
                rows={reportRowRecords}
                rowIdColumn="reportRowId"
                loading={isLoading}
                columnGroupingModel={columnGroupingModel}
                customStyle={{ maxHeight: '700px', overflowY: 'auto' }}
            />
        </>
    );
}
