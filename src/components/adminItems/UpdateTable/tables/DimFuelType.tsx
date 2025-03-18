import { QUERY_KEY } from '@/constants/QueryKey';
import { adminService } from '@/services/adminService';
import { GridColDef, GridRowsProp } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import TableRecords from '../TableRecords';

export default function DimFuelType() {
    const [rows, setRows] = useState<GridRowsProp>([]);
    const [nextId, setNextId] = useState(0);
    const { data, isLoading } = useQuery({
        queryKey: QUERY_KEY.DIM_FUEL_TYPE(),
        queryFn: () => adminService().queryTable('DIM_FUEL_TYPE')
    });
    useEffect(() => {
        if (data) {
            setRows(data);
            const maxId = Math.max(...data.map((row) => row.fuelTypeId));
            setNextId(maxId + 1);
        }
    }, [data]);
    const headers: GridColDef[] = [
        {
            field: 'fuelTypeCode',
            headerName: 'Fuel Type Code',
            flex: 1,
            editable: true
        },
        {
            field: 'fuelTypeName',
            headerName: 'Fuel Type Name',
            flex: 1,
            editable: true
        }
    ];
    const newRowTemplate = { id: nextId, fuelTypeId: nextId, fuelTypeCode: '', fuelTypeName: '' };
    const fieldToFocus = 'fuelTypeCode';
    return (
        <TableRecords
            rows={rows}
            headers={headers}
            setRows={setRows}
            isLoading={isLoading}
            rowIdColumn="fuelTypeId"
            newRowTemplate={newRowTemplate}
            fieldToFocus={fieldToFocus}
        />
    );
}
