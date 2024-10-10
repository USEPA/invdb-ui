import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { RenderCellData } from '../RenderCellData';
import { IOnlineReportRowRecord } from '@/models/IOnlineReportRowRecord';

export function getGridColDef(field: string, headerName: string): GridColDef {
    return {
        field: field,
        headerName: headerName,
        sortable: false,
        hideSortIcons: true,
        hideable: false,
        renderCell: (params: GridRenderCellParams<any, string>) => {
            return RenderCellData(params, 'emissionsChangeMap');
        }
    } as GridColDef;
}
export function renderYearValue(reportRowRecords: IOnlineReportRowRecord[]) {
    reportRowRecords.forEach((reportRow) => {
        if (reportRow.emissionsChangeMap) {
            for (const key in reportRow.emissionsChangeMap) {
                let cellValue;
                const value = reportRow.emissionsChangeMap[key];

                if (value === null || value === undefined) {
                    cellValue = '-';
                } else {
                    cellValue = value.toFixed(1);
                    if (key.toLowerCase().endsWith('percent')) {
                        cellValue = cellValue + '%';
                    }
                }
                reportRow[key] = cellValue;
            }
        }
    });
}
