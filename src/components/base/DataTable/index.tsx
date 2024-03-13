import { DataGrid, GridColDef } from '@mui/x-data-grid';
import CircularProgress from '@mui/material/CircularProgress';
import './styles.scss';

export default function DataTable({
    columns,
    rows,
    rowIdColumn = 'id',
    loading = false
}: {
    columns: GridColDef[];
    rows: any[];
    rowIdColumn?: string;
    loading?: boolean;
}) {
    const getRowId = (row: any) => row[rowIdColumn];
    if (!loading && rows.length === 0) {
        return <div>No data available</div>;
    }
    return (
        <div style={{ width: '100%', overflowX: 'scroll' }}>
            {loading ? (
                <CircularProgress />
            ) : (
                <DataGrid
                    initialState={{
                        pagination: { paginationModel: { pageSize: rows.length } } // Set pageSize to display all rows without pagination
                    }}
                    columns={columns}
                    rows={rows}
                    getRowId={getRowId}
                    density="compact"
                    hideFooterPagination
                    autoHeight // Enable auto height mode if needed
                />
            )}
        </div>
    );
}
