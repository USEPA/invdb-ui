import { QUERY_KEY } from '@/constants/QueryKey';
import { adminService } from '@/services/adminService';
import { GridColDef, GridRowsProp } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import TableRecords from '../TableRecords';

export default function DimGhgCategory() {
    const tablename = 'DIM_GHG_CATEGORY';
    const [rows, setRows] = useState<GridRowsProp>([]);
    const [nextId, setNextId] = useState(0);
    const { data, isLoading } = useQuery({
        queryKey: QUERY_KEY.DIM_GHG_CATEGORY(),
        queryFn: () => adminService().queryTable(tablename)
    });
    useEffect(() => {
        if (data) {
            setRows(data);
            const maxId = Math.max(...data.map((row) => row.ghgCategoryId));
            setNextId(maxId + 1);
        }
    }, [data]);
    const headers: GridColDef[] = [
        {
            field: 'ghgCategoryCode',
            headerName: 'GHG Category Code',
            flex: 1,
            editable: true
        },
        {
            field: 'ghgCategoryName',
            headerName: 'GHG Category Name',
            flex: 1,
            editable: true
        }
    ];
    const newRowTemplate = {
        id: nextId,
        ghgCategoryId: nextId,
        ghgCategoryCode: '',
        ghgCategoryName: ''
    };
    return (
        <TableRecords
            rows={rows}
            headers={headers}
            setRows={setRows}
            isLoading={isLoading}
            rowIdColumn="ghgCategoryId"
            newRowTemplate={newRowTemplate}
            tablename={tablename}
        />
    );
}
