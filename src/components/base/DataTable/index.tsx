import { DataGrid, GridColDef } from '@mui/x-data-grid';
import CircularProgress from '@mui/material/CircularProgress';
import './styles.scss';
import { isOverflown } from '@mui/x-data-grid/utils/domUtils';

export default function DataTable({
    columns,
    rows,
    rowIdColumn = 'id',
    loading = false,
    customStyle = {}
}: {
    columns: GridColDef[];
    rows: any[];
    rowIdColumn?: string;
    loading?: boolean;
    customStyle?: React.CSSProperties
}) {
    const getRowId = (row: any) => row[rowIdColumn];
    if (!loading && rows.length === 0) {
        return <div>No data available</div>;
    }
    return (
        <div style={{ width: '100%'}}>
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
                    pageSizeOptions={[15, 45, 100]}
                    // sx={scroll}
                    density="compact"
                    columnBuffer={33}
                    hideFooter={rows.length >= 100 ? false : true}
                    style={customStyle} 
                />
            )}
        </div>
    );
}
