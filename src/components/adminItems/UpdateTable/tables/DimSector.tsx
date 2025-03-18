import { QUERY_KEY } from '@/constants/QueryKey';
import { adminService } from '@/services/adminService';
import { GridColDef, GridRowsProp } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import TableRecords from '../TableRecords';

export default function DimSector() {
    const [rows, setRows] = useState<GridRowsProp>([]);
    const [nextId, setNextId] = useState(0);
    const { data, isLoading } = useQuery({
        queryKey: QUERY_KEY.DIM_SECTOR(),
        queryFn: () => adminService().queryTable('DIM_SECTOR')
    });
    useEffect(() => {
        if (data) {
            setRows(data);
            const maxId = Math.max(...data.map((row) => row.sectorId));
            setNextId(maxId + 1);
        }
    }, [data]);
    const headers: GridColDef[] = [
        {
            field: 'sectorCode',
            headerName: 'Sector Code',
            flex: 1,
            editable: true
        },
        {
            field: 'sectorName',
            headerName: 'Sector Name',
            flex: 1,
            editable: true
        }
    ];
    const newRowTemplate = { id: nextId, sectorId: nextId, sectorCode: '', sectorName: '' };
    const fieldToFocus = 'sectorCode';
    return (
        <TableRecords
            rows={rows}
            headers={headers}
            setRows={setRows}
            isLoading={isLoading}
            rowIdColumn="sectorId"
            newRowTemplate={newRowTemplate}
            fieldToFocus={fieldToFocus}
        />
    );
}
