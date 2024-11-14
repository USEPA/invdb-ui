import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import { numberUtil } from '@/utils/numberUtil';
import { Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';

export default function QcAnalyticViewerRaw({
    open,
    nodeName,
    onClose
}: {
    open: boolean;
    nodeName: string;
    onClose: () => void;
}) {
    const numberTemplate = (params: GridRenderCellParams<any, number>) => {
        const rawVal = params.value;
        if (rawVal) {
            return <span title={rawVal + ''}>{numberUtil().roundToDecimalPlace(rawVal, 5)}</span>;
        } else {
            return <span>{rawVal}</span>;
        }
    };
    const products = [
        {
            id: 1,
            subcategory2: '',
            fuel1: 'Coal',
            fuel2: '',
            geoRef: 'National',
            ghg: 'CO2',
            gwp: '1',
            recalc_1990: 0.0018906,
            recalc_2005: 0.003274383,
            recalc_2018: 0.003305528,
            recalc_2019: 0.003170516,
            recalc_2020: 0.00271942,
            recalc_2021: 0.00303,
            outlier_2022: 0.23
        },
        {
            id: 2,
            subcategory2: '',
            fuel1: 'Natural Gas',
            fuel2: '',
            geoRef: 'National',
            ghg: 'CO2',
            gwp: '1',
            recalc_1990: 0,
            recalc_2005: 0,
            recalc_2018: 0,
            recalc_2019: 0,
            recalc_2020: 0,
            recalc_2021: 0,
            outlier_2022: 0.07
        },
        {
            id: 3,
            subcategory2: '',
            fuel1: 'Petroleum',
            fuel2: '',
            geoRef: 'National',
            ghg: 'CO2',
            gwp: '1',
            recalc_1990: 0,
            recalc_2005: 0,
            recalc_2018: 0,
            recalc_2019: 0,
            recalc_2020: 0,
            recalc_2021: 0,
            outlier_2022: 0.08
        }
    ];
    const columns: GridColDef[] = [
        { field: 'subcategory2', headerName: 'Subcategory2', width: 125 },
        { field: 'fuel1', headerName: 'Fuel1', width: 100 },
        { field: 'fuel2', headerName: 'Fuel2', width: 75 },
        { field: 'geoRef', headerName: 'GeoRef', width: 100 },
        { field: 'ghg', headerName: 'GHG', width: 75 },
        { field: 'gwp', headerName: 'GWP', width: 75 },
        {
            field: 'recalc_1990',
            headerName: 'Recalc 1990',
            width: 115,
            renderCell: numberTemplate
        },
        { field: 'recalc_2005', headerName: 'Recalc 2005', width: 115, renderCell: numberTemplate },
        { field: 'recalc_2018', headerName: 'Recalc 2018', width: 115, renderCell: numberTemplate },
        { field: 'recalc_2019', headerName: 'Recalc 2019', width: 115, renderCell: numberTemplate },
        { field: 'recalc_2020', headerName: 'Recalc 2020', width: 115, renderCell: numberTemplate },
        { field: 'recalc_2021', headerName: 'Recalc 2021', width: 115, renderCell: numberTemplate },
        {
            field: 'outlier_2022',
            headerName: 'Outlier 2022',
            width: 125,
            renderCell: numberTemplate
        }
    ];
    return (
        <Dialog
            open={open}
            onClose={onClose}
            scroll="paper"
            aria-labelledby="alert-dialog-title"
            maxWidth="lg"
            fullWidth
        >
            <DialogTitle id="alert-dialog-title">{nodeName}</DialogTitle>
            <DialogContent>
                <DataTable columns={columns} rows={products} />
            </DialogContent>
            <DialogActions>
                <BaseButton onClick={onClose}>Close</BaseButton>
            </DialogActions>
        </Dialog>
    );
}
