import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IReportingYear } from '@/models/IReportingYear';
import { dimService } from '@/services/dimService';
import { qcReportService } from '@/services/qcReportService';
import { GridColDef } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { RenderCellData } from './RenderCellData';
import { RenderRowTitle } from './RenderRowTitle';
import { getReportDefinition } from './reportDefinition';

export default function QcDiffReportDisplay(props) {
    const { year } = useYearUsecase();
    const filterValue = props.filterValue;
    const selectedReport = props.selectedReport;
    const yearsListData = useQuery({
        queryKey: QUERY_KEY.ONLINE_REPORT_YEARS(year),
        queryFn: () => dimService().getTimeSeries(year)
    }).data;
    const yearsList: IReportingYear[] = yearsListData ? yearsListData : [];
    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.QC_COMP_REPORT_DATA(selectedReport.reportId),
        queryFn: () => qcReportService().getQcReportData(selectedReport.reportId)
    });
    const headers: GridColDef[] = [
        {
            field: 'rowTitle',
            headerName: selectedReport.reportRowsHeader,
            width: 404,
            // resizable: true, //requires pro version
            sortable: false,
            hideSortIcons: true,
            hideable: false,
            renderCell: ({ value, row }) => RenderRowTitle(value, row)
        }
    ];

    yearsList.forEach((reportYear) => {
        if (reportYear.year <= year - 2) {
            headers.push({
                field: reportYear.year.toString(),
                headerName: reportYear.year + '',
                width: 120,
                sortable: false,
                disableColumnMenu: true,
                hideable: !((reportYear.year - 1990) % 15 == 0 || reportYear.year > year - 7),
                type: 'number',
                renderCell: ({ value, row, field }) =>
                    RenderCellData(value, row, field, filterValue)
            });
        }
    });

    if (isLoading) return <>Loading...</>;
    const reportDefinition = {
        ...getReportDefinition(selectedReport),
        props: {
            years: yearsList,
            data: data,
            filterValue: filterValue,
            headers: headers,
            reportTitle: selectedReport.reportTitle
        }
    };
    return <>{React.createElement(reportDefinition.component, reportDefinition.props)}</>;
}
