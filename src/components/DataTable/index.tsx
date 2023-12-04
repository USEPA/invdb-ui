import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { useState } from 'react';

export default function DataTable({
    columns,
    rows,
    rowIdColumn
}: {
    columns: GridColDef[];
    rows: any[];
    rowIdColumn: string;
}) {
    const getRowId = (row: any) => row[rowIdColumn];
    const [paginationModel] = useState({
        pageSize: 10,
        page: 0
    });
    if (rows.length === 0) {
        return <div>No data available</div>;
    }
    return (
        <div style={{ height: 400, width: '100%' }}>
            <DataGrid
                paginationModel={paginationModel}
                columns={columns}
                rows={rows}
                getRowId={getRowId}
            />
        </div>
    );
}
