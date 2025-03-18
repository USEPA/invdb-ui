import { Button } from '@mui/material';
import { GridRowModes, GridSlotProps, GridToolbarContainer } from '@mui/x-data-grid';
import { MdAdd } from 'react-icons/md';

export default function EditToolbar(props: GridSlotProps['toolbar']) {
    const { apiRef, rows, setRows, setRowModesModel, newRowTemplate, fieldToFocus } = props;
    const id = newRowTemplate.id;
    const handleClick = () => {
        setRows((oldRows) => [...oldRows, { ...newRowTemplate, isNew: true }]);
        setRowModesModel((oldModel) => ({
            ...oldModel,
            [id]: { mode: GridRowModes.Edit, fieldToFocus: fieldToFocus }
        }));
        // Update pagination and focus
        setTimeout(() => {
            apiRef.current.setPage(
                Math.ceil(
                    (rows.length + 1) / apiRef.current.state.pagination.paginationModel.pageSize
                )
            );
            apiRef.current.setCellFocus(id, fieldToFocus); // Focus on the specified field of the new row
        }, 100); // Timeout to ensure grid is updated
    };

    return (
        <GridToolbarContainer>
            <Button color="primary" startIcon={<MdAdd />} onClick={handleClick}>
                Add record
            </Button>
        </GridToolbarContainer>
    );
}
