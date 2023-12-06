import { DataGrid, GridColDef, GridToolbar } from '@mui/x-data-grid';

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
    if (rows.length === 0) {
        return <div>No data available</div>;
    }
    return (
        <div style={{ height: 370, width: '100%' }}>
            <DataGrid
                initialState={{
                    pagination: { paginationModel: { pageSize: 5 } }
                }}
                columns={columns}
                rows={rows}
                getRowId={getRowId}
                pageSizeOptions={[5, 10, 25]}
                slots={{ toolbar: GridToolbar }}
            />
        </div>
    );
}
