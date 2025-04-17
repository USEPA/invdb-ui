import XLSX from 'xlsx';

export function readExcelCell(worksheet: XLSX.WorkSheet, cellReference: string) {
    const cell = worksheet[cellReference.toUpperCase()];
    if (cell) {
        return cell.v; // This is the value of the cell
    } else {
        return null; // Cell not found
    }
}
