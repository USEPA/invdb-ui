import { DataGrid, GridColDef, GridColumnGroupingModel } from '@mui/x-data-grid';
import CircularProgress from '@mui/material/CircularProgress';
import './styles.scss';

export default function DataTable({
    columns,
    rows,
    ...props
}: {
    columns: GridColDef[];
    rows: any[];
    [key: string]: any;
}) {
    // Additional properties needed for datatable
    const rowIdColumn = props.rowIdColumn != undefined ? props.rowIdColumn : 'id';
    const loading = props.loading != undefined ? props.loading : false;
    const customStyle: React.CSSProperties =
        props.customStyle != undefined ? props.customStyle : {};
    const columnGroupingModel: GridColumnGroupingModel =
        props.columnGroupingModel != undefined ? props.columnGroupingModel : [];

    const getRowId = (row: any) => row[rowIdColumn];
    if (!loading && rows.length === 0) {
        return <div>No data available</div>;
    }
    return (
        <div style={{ height: '80vh', width: '100%' }}>
            {loading ? (
                <CircularProgress />
            ) : (
                <DataGrid
                    style={{ height: '100%', width: '100%' }} //
                    initialState={{
                        pagination: {
                            paginationModel: { pageSize: 100 }
                        }
                    }}
                    columns={columns}
                    rows={rows}
                    getRowId={getRowId}
                    pageSizeOptions={[15, 45, 100]}
                    // sx={scroll}
                    density="compact"
                    // columnBuffer={33}
                    hideFooter={rows.length >= 100 ? false : true}
                    sx={{ ...customStyle, overflowY: 'auto' }}
                    columnGroupingModel={columnGroupingModel}
                />
            )}
        </div>
    );
}
