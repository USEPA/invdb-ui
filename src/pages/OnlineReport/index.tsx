import { Box, Card, CardContent, Grid, Paper } from '@mui/material';
import OnlineReportDisplay from '@/components/onlineReport/Display';
import OnlineReportUpload from '@/components/onlineReport/Upload';
import OnlineReportProcess from '@/components/onlineReport/Process';
import { useEffect } from 'react';
import OnlineReportSelect from '@/components/onlineReport/Select';
import React, {useState} from 'react';
import {render} from "react-dom";
import {rows as dataRows, headerRow} from '@/components/base/OnlineReport/rows';
import {columns as dataColumns} from '@/components/base/OnlineReport/columns';
import { CellChange, ChevronCell, Id, ReactGrid, Row } from '@silevis/reactgrid';
import BaseReactGrid from '@/components/base/OnlineReport';
import "@silevis/reactgrid/styles.css";

/* 
  searches for a chevron cell in given row
*/
const findChevronCell = (row: Row) =>
    row.cells.find((cell) => cell.type === "chevron") as ChevronCell | undefined;
  
  /* 
    searches for a parent of given row
  */
  const findParentRow = (rows: Row[], row: Row) =>
    rows.find((r) => {
      const foundChevronCell = findChevronCell(row);
      return foundChevronCell ? r.rowId === foundChevronCell.parentId : false;
    });
  
  /* 
    check if the row has children
  */
  const hasChildren = (rows: Row[], row: Row): boolean =>
    rows.some((r) => {
      const foundChevronCell = findChevronCell(r);
      return foundChevronCell ? foundChevronCell.parentId === row.rowId : false;
    });
  
  /* 
    Checks is row expanded
  */
  const isRowFullyExpanded = (rows: Row[], row: Row): boolean => {
    const parentRow = findParentRow(rows, row);
    if (parentRow) {
      const foundChevronCell = findChevronCell(parentRow);
      if (foundChevronCell && !foundChevronCell.isExpanded) return false;
      return isRowFullyExpanded(rows, parentRow);
    }
    return true;
  };
  
  const getExpandedRows = (rows: Row[]): Row[] =>
    rows.filter((row) => {
      const areAllParentsExpanded = isRowFullyExpanded(rows, row);
      return areAllParentsExpanded !== undefined ? areAllParentsExpanded : true;
    });
  
  const getDirectChildRows = (rows: Row[], parentRow: Row): Row[] =>
    rows.filter(
      (row) =>
        !!row.cells.find(
          (cell) =>
            cell.type === "chevron" &&
            (cell as ChevronCell).parentId === parentRow.rowId
        )
    );
  
  const assignIndentAndHasChildren = (
    rows: Row[],
    parentRow: Row,
    indent: number = 0
  ) => {
    ++indent;
    getDirectChildRows(rows, parentRow).forEach((row) => {
      const foundChevronCell = findChevronCell(row);
      const hasRowChildrens = hasChildren(rows, row);
      if (foundChevronCell) {
        foundChevronCell.indent = indent;
        foundChevronCell.hasChildren = hasRowChildrens;
      }
      if (hasRowChildrens) assignIndentAndHasChildren(rows, row, indent);
    });
  };
  
  const buildTree = (rows: Row[]): Row[] =>
    rows.map((row) => {
      const foundChevronCell = findChevronCell(row);
      if (foundChevronCell && !foundChevronCell.parentId) {
        const hasRowChildrens = hasChildren(rows, row);
        foundChevronCell.hasChildren = hasRowChildrens;
        if (hasRowChildrens) assignIndentAndHasChildren(rows, row);
      }
      return row;
    });
  
  export const ChevronCellExample: React.FunctionComponent = () => {
    const [columns, setColumns] = useState(() => dataColumns(true, false));
    const [rows, setRows] = useState(() => buildTree(dataRows(true)));
    const [rowsToRender, setRowsToRender] = useState<Row[]>([
      headerRow,
      ...getExpandedRows(rows)
    ]);
  
    const handleChanges = (changes: CellChange[]) => {
      const newRows = [...rows];
      changes.forEach((change) => {
        const changeRowIdx = rows.findIndex((el) => el.rowId === change.rowId);
        const changeColumnIdx = columns.findIndex(
          (el) => el.columnId === change.columnId
        );
        newRows[changeRowIdx].cells[changeColumnIdx] = change.newCell;
      });
      setRows(buildTree(newRows));
      setRowsToRender([headerRow, ...getExpandedRows(newRows)]);
    };
  
    const handleColumnResize = (ci: Id, width: number) => {
      setColumns((prevColumns) => {
          const columnIndex = prevColumns.findIndex(el => el.columnId === ci);
          const resizedColumn = prevColumns[columnIndex];
          const updatedColumn = { ...resizedColumn, width };
          prevColumns[columnIndex] = updatedColumn;
          return [...prevColumns];
      });
  }

    return (
      <ReactGrid
        rows={rowsToRender}
        columns={columns}
        onColumnResized={handleColumnResize}
        stickyLeftColumns={1}
        onCellsChanged={handleChanges}
      />
    );
  };

export default function OnlineReport() {
    useEffect(() => {
        document.title = 'InvDB Online Reports';
    });
    return (
        <>
            <Grid container spacing={2}>
                <Grid item xs={4} style={{ display: 'flex' }}>
                    <Paper style={{ flex: 1 }}>
                        <h4>Select Reports</h4>
                        <OnlineReportSelect />
                    </Paper>
                </Grid>
                
                <Grid item xs={12}>
                    <Box>
                        <Card>
                            <CardContent>
                                <h4>Report</h4>
                                <ChevronCellExample />
                            </CardContent>
                        </Card>
                    </Box>
                </Grid>
            </Grid>
        </>
    );
}
