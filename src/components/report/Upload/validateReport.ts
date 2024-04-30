import * as XLSX from 'xlsx';
import { readExcelCell } from '@/utils/readExcelCellData';
import { ERROR_MESSAGE } from '@/constants/ErrorMessage';

export async function validateReport(file: File, usecase: string): Promise<string[]> {
    return new Promise((resolve) => {
        const errors: string[] = [];
        const arrayBuffer = new FileReader();
        arrayBuffer.readAsArrayBuffer(file);
        arrayBuffer.onload = async (e) => {
            const data = e.target?.result;
            const workbook = XLSX.read(data, { type: 'array' });
            // 1. Check for the presence of a specific worksheet/tab
            const sheetName = 'Table';
            if (!workbook.SheetNames.includes(sheetName)) {
                errors.push(ERROR_MESSAGE.MISSING_SHEET(sheetName));
            } else {
                const worksheet = workbook.Sheets[sheetName];
                // 2. Cell B2: table name is required
                const tableName = readExcelCell(worksheet, 'b2');
                if (!tableName) {
                    errors.push(ERROR_MESSAGE.MISSING_TABLENAME);
                }
            }
            //3. Check for Queries tab
            const sheetName2 = 'Queries';
            if (!workbook.SheetNames.includes(sheetName2)) {
                errors.push(ERROR_MESSAGE.MISSING_SHEET(sheetName2));
            } else {
                const worksheet = workbook.Sheets[sheetName2];
                // Cell A1: AGGREGATESTO  if state.
                // comment out no longer needed - INVDB-435
                // if (usecase === 'state') {
                //     const cellA1Txt = readExcelCell(worksheet, 'a1');
                //     if (!cellA1Txt || 'aggregatesto' !== cellA1Txt.toLowerCase()) {
                //         errors.push(ERROR_MESSAGE.MISSING_AGGREGATESTO);
                //     }
                // }
                //4. Cell C1: Formula
                const cellC1Txt = readExcelCell(worksheet, 'c1');
                if (!cellC1Txt || 'formula' !== cellC1Txt.toLowerCase()) {
                    errors.push(ERROR_MESSAGE.MISSING_FORMULA);
                }
            }
            //5. Check for Export tab
            const sheetName3 = 'Export';
            if (!workbook.SheetNames.includes(sheetName3)) {
                errors.push(ERROR_MESSAGE.MISSING_SHEET(sheetName3));
            }
            //6. Check for Queries_Results tab
            const sheetName4 = 'Query_Results';
            if (!workbook.SheetNames.includes(sheetName4)) {
                errors.push(ERROR_MESSAGE.MISSING_SHEET(sheetName4));
            }
            resolve(errors);
        };
    });
}
