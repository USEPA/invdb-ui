import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReport } from '@/models/IDimReport';
import { dimService } from '@/services/dimService';

import Checkbox from '@mui/material/Checkbox';
import { GridColDef, GridFilterModel, GridRenderCellParams, GridValueFormatterParams } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useRef, useState } from 'react';
import OnlineReportDownload from '../Download';
import OnlineReportErrorLog from '../ErrorLog';
import { dateUtil } from '@/utils/dateUtil';
import { IReportingYear } from '@/models/IReportingYear';
import { IOnlineReportOutput } from '@/models/IOnlineReportOutput';
import { IDimReportRow } from '@/models/IDimReportRow';

const label = { inputProps: { 'aria-label': 'Select DimReport' } };

export default function OnlineReportDisplay({ selectedReport }: { selectedReport: IDimReport }) {
    const { usecase, year } = useYearUsecase();
    const [isErrorDialogOpen, setErrorDialogOpen] = useState(false);
    const errorLogDimReport = useRef<IDimReport>();

    const yearsListData=useQuery({
        queryKey: QUERY_KEY.DIM_ONLINE_REPORT_YEARS(year),
        queryFn: () => dimService().getOnlineReportYears(year)
    }).data;

    const filter: GridFilterModel= {
        items: []
    };
    
    const yearsList: IReportingYear[] = yearsListData ? yearsListData : [];

    const headers: GridColDef[] = [
        {
            field: 'rowTitle',
            headerName: selectedReport.reportRowsHeader,
            width: 404, 
            // resizable: true,
            hideSortIcons:true,
            hideable: false,
            renderCell: RenderRowTitle
        }
    ];
    yearsList.forEach((reportYear, index) => {
        headers.push({
            field: 'y'+reportYear.year,
            headerName: reportYear.year,
            width: 65, 
            sortable: false,
            disableColumnMenu: true,
            hideable: (((Number.parseInt(reportYear.year)-1990)%15)!=0) && reportYear.year!=(year-2).toFixed(),
            renderCell: RenderCellData
        });
    });

    function RenderRowTitle(props: GridRenderCellParams<any,String>) {
        const {value, row} = props;
        if(row.rowTitle === row.rowGroup){
            return <span style={{fontSize:"16px"}}><strong>{value}</strong></span>;
        } else {
            if(row.rowSubgroup.length > 0 ) {
                if(row.rowSubgroup === row.rowTitle) {
                    return <span style={{fontSize:"14px"}}><b><i>&nbsp;&nbsp;&nbsp;{value}</i></b></span>;
                } else {
                    return <span style={{fontSize:"12px"}}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{value}</span>;
                }
            } else {
                return <span style={{fontSize:"14px"}}>&nbsp;&nbsp;&nbsp;{value}</span>;
            }
        }
    }

    function RenderCellData(props: GridRenderCellParams<any,String>) {
        const {value, row} = props;
        if(row.rowTitle === row.rowGroup){
            return <span><strong>{value}</strong></span>;
        } 
        
        if(row.rowSubgroup.length > 0 ) {
            if(row.rowSubgroup != row.rowTitle) {
                return <span>{value}</span>;
            } else {
                return <span><strong><i>{value}</i></strong></span>;
            }
        } 
    }

    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.DIM_ONLINE_REPORT_DATA(selectedReport.reportId),
        queryFn: () => dimService().getOnlineReportData(selectedReport.reportId)
    });
    const reportRows: IDimReportRow[] = data ? data : [];
    reportRows.forEach((reportRow, index) => {
        if(reportRow.emissionsMap){
            for (var key in reportRow.emissionsMap){
                let cellValue;
                let value = reportRow.emissionsMap[key];

                if (!value){
                    cellValue = '-';
                } else {
                    if (value == 0){
                        cellValue = '-';
                    } else if (Math.abs(Math.round(value*100)) < 5){
                        cellValue = '+';
                    } else {
                        cellValue = Math.round(value*10)/10;
                    }
                
                    if(cellValue<0){
                        cellValue = '(' + Math.abs(cellValue) + ')';
                    }
                }
                reportRow['y'+key] = cellValue;
            }
        }
    });

    const handleViewError = (DimReport: IDimReport) => {
        errorLogDimReport.current = DimReport;
        setErrorDialogOpen(true);
    };

    return (
        <>
            <h4 style={{margin: '5px'}}>Report Title: {selectedReport.reportTitle}</h4>
            <DataTable 
                columns={headers}
                rows={reportRows}
                rowIdColumn="reportRowId"
                loading={isLoading}
                customStyle={{ maxHeight: '700px', overflowY: 'auto'}}
            />
            {isErrorDialogOpen && errorLogDimReport.current && (
                <OnlineReportErrorLog
                    report={errorLogDimReport.current}
                    open={isErrorDialogOpen}
                    onClose={() => setErrorDialogOpen(false)}
                />
            )}
        </>
    );
}
