import { Button } from '@mui/material';
import { GridRowModes, GridSlotProps, GridToolbarContainer } from '@mui/x-data-grid';
import { useState } from 'react';
import { MdAdd } from 'react-icons/md';

export default function EditToolbar(props: GridSlotProps['toolbar']) {
    const { apiRef, rows, setRows, setRowModesModel, newRowTemplate, addNewRow, setAddNewRow } =
        props;
    const id = newRowTemplate.id;
    const handleClick = () => {
        setAddNewRow(false);
        setRows((oldRows) => [...oldRows, { ...newRowTemplate, isNew: true }]);
        setRowModesModel((oldModel) => ({
            ...oldModel,
            [id]: { mode: GridRowModes.Edit, fieldToFocus: fieldToFocus }
        }));
        // Get the first field dynamically from the row object
        const fieldToFocus = Object.keys(rows[0])[1];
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
            <Button
                color="primary"
                startIcon={<MdAdd />}
                onClick={handleClick}
                disabled={!addNewRow}
            >
                Add record
            </Button>
        </GridToolbarContainer>
    );
}
