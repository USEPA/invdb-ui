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
                        pagination: {
                            paginationModel: { pageSize: rows.length >= 100 ? 100 : rows.length }
                        } // Set pageSize to display all rows without pagination. there is a limitation of 100
                    }}
                    columns={columns}
                    rows={rows}
                    getRowId={getRowId}
                    pageSizeOptions={[100]}
                    density="compact"
                    hideFooterPagination={rows.length >= 100 ? false : true}
                    autoHeight // Enable auto height mode if needed
                />
            )}
        </div>
    );
}
