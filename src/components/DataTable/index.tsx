import { DataGrid, GridColDef, GridToolbar } from '@mui/x-data-grid';
import CircularProgress from '@mui/material/CircularProgress';

export default function DataTable({
    columns,
    rows,
    rowIdColumn,
    loading = false
}: {
    columns: GridColDef[];
    rows: any[];
    rowIdColumn: string;
    loading?: boolean;
}) {
    const getRowId = (row: any) => row[rowIdColumn];
    if (rows.length === 0) {
        return <div>No data available</div>;
    }
    return (
        <div style={{ height: 370, width: '100%' }}>
            {loading ? (
                <CircularProgress />
            ) : (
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
            )}
        </div>
    );
}
