import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import { Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { GridColDef } from '@mui/x-data-grid';

export default function QcAnalyticViewerRaw({
    open,
    nodeName,
    onClose
}: {
    open: boolean;
    nodeName: string;
    onClose: () => void;
}) {
    const products = [
        {
            id: '1000',
            code: 'f230fh0g3',
            name: 'Bamboo Watch',
            description: 'Product Description',
            image: 'bamboo-watch.jpg',
            price: 65,
            category: 'Accessories',
            quantity: 24,
            inventoryStatus: 'INSTOCK',
            rating: 5
        },
        {
            id: '1001',
            code: 'nvklal433',
            name: 'Black Watch',
            description: 'Product Description',
            image: 'black-watch.jpg',
            price: 72,
            category: 'Accessories',
            quantity: 61,
            inventoryStatus: 'INSTOCK',
            rating: 4
        },
        {
            id: '1002',
            code: 'zz21cz3c1',
            name: 'Blue Band',
            description: 'Product Description',
            image: 'blue-band.jpg',
            price: 79,
            category: 'Fitness',
            quantity: 2,
            inventoryStatus: 'LOWSTOCK',
            rating: 3
        },
        {
            id: '1003',
            code: '244wgerg2',
            name: 'Blue T-Shirt',
            description: 'Product Description',
            image: 'blue-t-shirt.jpg',
            price: 29,
            category: 'Clothing',
            quantity: 25,
            inventoryStatus: 'INSTOCK',
            rating: 5
        }
    ];
    const columns: GridColDef[] = [
        { field: 'name', headerName: 'Row Labels' },
        { field: 'recalc_1990', headerName: 'Recalc 1990' },
        { field: 'recalc_2005', headerName: 'Recalc 2005' },
        { field: 'recalc_2018', headerName: 'Recalc 2018' },
        { field: 'recalc_2019', headerName: 'Recalc 2019' },
        { field: 'recalc_2020', headerName: 'Recalc 2020' },
        { field: 'recalc_2021', headerName: 'Recalc 2021' },
        { field: 'recalc_2022', headerName: 'Recalc 2022' }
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
