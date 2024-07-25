import { DataGrid, GridColDef, GridFilterModel } from '@mui/x-data-grid';
import CircularProgress from '@mui/material/CircularProgress';
import './styles.scss';

export default function DataTable({
    columns,
    rows,
    rowIdColumn = 'id',
    loading = false,
    filter,
    pageSize
}: {
    columns: GridColDef[];
    rows: any[];
    rowIdColumn?: string;
    loading?: boolean;
    filter: GridFilterModel
    pageSize: number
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
                        filter: {
                            filterModel: filter
                        },
                        pagination: {
                            paginationModel: { pageSize: rows.length >= pageSize ? pageSize : rows.length }
                        } // Set pageSize to display all rows without pagination. there is a limitation of 100
                    }}
                    columns={columns}
                    rows={rows}
                    getRowId={getRowId}
                    pageSizeOptions={[100]}
                    density="compact"
                    hideFooter={rows.length >= 100 ? false : true}
                    autoHeight // Enable auto height mode if needed

                />
            )}
        </div>
    );
}
