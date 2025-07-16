import ConfirmationDialog from '@/components/ConfirmationDialog';
import { Alert, AlertProps, Box } from '@mui/material';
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
import { useState } from 'react';
import { MdCancel, MdDelete, MdEdit, MdOutlineSave } from 'react-icons/md';
import EditToolbar from './EditToolbar';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { adminService } from '@/services/adminService';
import Snackbar from '@mui/material/Snackbar';
import axios from 'axios';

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
    const queryClient = useQueryClient();
    const rowIdColumn = props.rowIdColumn != undefined ? props.rowIdColumn : 'id';
    const isLoading = props.loading != undefined ? props.loading : false;
    const newRowTemplate = props.newRowTemplate != undefined ? props.newRowTemplate : { id: 0 };
    const tablename = props.tablename;
    const [addNewRow, setAddNewRow] = useState(true);
    const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
    const [confirmDeleteDialogOpen, setConfirmDeleteDialogOpen] = useState(false);
    const [currentRowId, setCurrentRowId] = useState<GridRowId>();
    const [snackbar, setSnackbar] = useState<Pick<AlertProps, 'children' | 'severity'> | null>(
        null
    );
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
    const updateTable = useMutation({
        mutationFn: async ({
            record,
            action,
            oldRecord = {}
        }: {
            record: any;
            action: string;
            oldRecord?: any;
        }) => adminService().updateTable(tablename, record, action, oldRecord),
        onSuccess: (data) => {
            setSnackbar({ children: data.data + '', severity: 'success' });
            queryClient.invalidateQueries({ queryKey: [tablename] });
        },
        onError: (error) => {
            if (axios.isAxiosError(error)) {
                setSnackbar({ children: error.response?.data + '', severity: 'error' });
            } else {
                setSnackbar({ children: error + '', severity: 'error' });
            }
        }
    });
    const handleSaveClick = (id: GridRowId) => () => {
        setCurrentRowId(id);
        setConfirmDialogOpen(true);
    };
    const handleConfirmSave = () => {
        if (currentRowId)
            setRowModesModel({ ...rowModesModel, [currentRowId]: { mode: GridRowModes.View } });
        setConfirmDialogOpen(false); // Close confirmation dialog
    };
    const handleDeleteClick = (id: GridRowId) => () => {
        setCurrentRowId(id);
        setConfirmDeleteDialogOpen(true);
    };
    const handleConfirmDelete = () => {
        if (currentRowId) {
            const deleteRow = rows.find((row) => row[rowIdColumn] === currentRowId);
            if (deleteRow) {
                updateTable.mutate({ record: deleteRow, action: 'delete' });
                setRows(rows.filter((row) => row[rowIdColumn] !== currentRowId));
            }
        }
        setConfirmDeleteDialogOpen(false);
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
        const updatedRow = { ...newRow, isNew: false };
        const oldRow = rows.find((row) => row[rowIdColumn] === newRow[rowIdColumn]);
        setRows(rows.map((row) => (row[rowIdColumn] === newRow[rowIdColumn] ? updatedRow : row)));
        setAddNewRow(true);
        updateTable.mutate({ record: newRow, action: 'update', oldRecord: oldRow });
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
    const handleCloseSnackbar = () => setSnackbar(null);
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
                            addNewRow,
                            setAddNewRow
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
            <ConfirmationDialog
                open={confirmDialogOpen}
                onClose={() => setConfirmDialogOpen(false)}
                onConfirm={handleConfirmSave}
                dialogTxt="Are you sure you want to save these changes?"
            />
            <ConfirmationDialog
                open={confirmDeleteDialogOpen}
                onClose={() => setConfirmDeleteDialogOpen(false)}
                onConfirm={handleConfirmDelete}
                dialogTxt="Are you sure you want to delete this record?"
            />
            {!!snackbar && (
                <Snackbar
                    open
                    anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                    onClose={handleCloseSnackbar}
                    autoHideDuration={6000}
                >
                    <Alert {...snackbar} onClose={handleCloseSnackbar} />
                </Snackbar>
            )}
        </div>
    );
}
