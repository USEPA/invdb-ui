import { Box } from '@mui/material';
import {
    DataGrid,
    GridActionsCellItem,
    GridColDef,
    GridEventListener,
    GridRowEditStopReasons,
    GridRowId,
    GridRowModel,
    GridRowModes,
    GridRowModesModel,
    GridRowsProp,
    useGridApiRef
} from '@mui/x-data-grid';
import { useEffect, useState } from 'react';
import EditToolbar from './EditToolbar';
import { MdCancel, MdDelete, MdEdit, MdOutlineSave } from 'react-icons/md';

export default function TableRecords({
    rows,
    headers,
    setRows,
    ...props
}: {
    rows: GridRowsProp;
    headers: GridColDef[];
    setRows: React.Dispatch<React.SetStateAction<GridRowsProp>>;
    [key: string]: any;
}) {
    const apiRef = useGridApiRef();
    const rowIdColumn = props.rowIdColumn != undefined ? props.rowIdColumn : 'id';
    const isLoading = props.loading != undefined ? props.loading : false;
    const newRowTemplate = props.newRowTemplate != undefined ? props.newRowTemplate : { id: 0 };
    const fieldToFocus = props.fieldToFocus != undefined ? props.fieldToFocus : headers[0].field;
    // add actions to headers
    headers = [
        ...headers,
        {
            field: '',
            headerName: '',
            type: 'actions',
            flex: 0.25,
            getActions: ({ id }) => {
                const isInEditMode = rowModesModel[id]?.mode === GridRowModes.Edit;

                if (isInEditMode) {
                    return [
                        <GridActionsCellItem
                            icon={<MdOutlineSave />}
                            label="Save"
                            sx={{
                                color: 'primary.main'
                            }}
                            onClick={handleSaveClick(id)}
                        />,
                        <GridActionsCellItem
                            icon={<MdCancel />}
                            label="Cancel"
                            className="textPrimary"
                            onClick={handleCancelClick(id)}
                            color="inherit"
                        />
                    ];
                }

                return [
                    <GridActionsCellItem
                        icon={<MdEdit />}
                        label="Edit"
                        className="textPrimary"
                        onClick={handleEditClick(id)}
                        color="inherit"
                    />,
                    <GridActionsCellItem
                        icon={<MdDelete />}
                        label="Delete"
                        onClick={handleDeleteClick(id)}
                        color="inherit"
                    />
                ];
            }
        }
    ];
    const [rowModesModel, setRowModesModel] = useState<GridRowModesModel>({});
    const handleSaveClick = (id: GridRowId) => () => {
        alert('handle save click');
        setRowModesModel({ ...rowModesModel, [id]: { mode: GridRowModes.View } });
    };
    const handleDeleteClick = (id: GridRowId) => () => {
        setRows(rows.filter((row) => row[rowIdColumn] !== id));
    };
    const handleCancelClick = (id: GridRowId) => () => {
        setRowModesModel({
            ...rowModesModel,
            [id]: { mode: GridRowModes.View, ignoreModifications: true }
        });
    };
    const handleEditClick = (id: GridRowId) => () => {
        setRowModesModel({ ...rowModesModel, [id]: { mode: GridRowModes.Edit } });
    };
    const processRowUpdate = (newRow: GridRowModel) => {
        alert('inside processRowUpdate');
        const updatedRow = { ...newRow, isNew: false };
        setRows(rows.map((row) => (row[rowIdColumn] === newRow[rowIdColumn] ? updatedRow : row)));
        return updatedRow;
    };

    const handleRowModesModelChange = (newRowModesModel: GridRowModesModel) => {
        setRowModesModel(newRowModesModel);
    };
    const handleRowEditStop: GridEventListener<'rowEditStop'> = (params, event) => {
        if (params.reason === GridRowEditStopReasons.rowFocusOut) {
            event.defaultMuiPrevented = true;
        }
    };
    return (
        <div>
            <Box
                sx={{
                    height: 423,
                    width: '100%',
                    '& .actions': {
                        color: 'text.secondary'
                    },
                    '& .textPrimary': {
                        color: 'text.primary'
                    }
                }}
            >
                <DataGrid
                    rows={rows}
                    apiRef={apiRef}
                    columns={headers}
                    editMode="row"
                    getRowId={(row) => row[rowIdColumn]}
                    loading={isLoading}
                    rowModesModel={rowModesModel}
                    onRowModesModelChange={handleRowModesModelChange}
                    onRowEditStop={handleRowEditStop}
                    processRowUpdate={processRowUpdate}
                    slots={{ toolbar: EditToolbar }}
                    slotProps={{
                        toolbar: {
                            apiRef,
                            rows,
                            setRows,
                            setRowModesModel,
                            newRowTemplate,
                            fieldToFocus
                        }
                    }}
                    pageSizeOptions={[10, 25, 50, 100]}
                    initialState={{
                        pagination: {
                            paginationModel: { pageSize: 10 }
                        }
                    }}
                    rowHeight={30} // Adjust row height
                    columnHeaderHeight={35}
                    sx={{
                        '& .MuiDataGrid-cell': {
                            padding: '2px 8px', // Reduce cell padding
                            fontSize: '0.75rem' // Decrease font size
                        },
                        '& .MuiDataGrid-columnHeader': {
                            padding: '2px 8px', // Reduce header padding
                            fontSize: '1rem' // Decrease font size
                        }
                    }}
                />
            </Box>
        </div>
    );
}
