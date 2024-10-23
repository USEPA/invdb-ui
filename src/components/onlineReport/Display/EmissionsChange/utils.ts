import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { RenderCellData } from '../RenderCellData';

export function getGridColDef(field: string, headerName: string): GridColDef {
    return {
        field: field,
        headerName: headerName,
        sortable: false,
        hideSortIcons: true,
        hideable: false,
        renderCell: (params: GridRenderCellParams<any, string>) => {
            const value = params.row['emissionsChangeMap'].get(field);
            const formattedValue = getFormattedValue(value, field);
            return RenderCellData(params.row, value, formattedValue);
        }
    } as GridColDef;
}

export function getFormattedValue(value: number, field: string) {
    let formattedValue;
    if (value === null || value === undefined) {
        formattedValue = '-';
    } else {
        formattedValue = value.toFixed(1);
        if (field.toLowerCase().endsWith('percent')) {
            formattedValue = formattedValue + '%';
        }
    }
    return formattedValue;
}
