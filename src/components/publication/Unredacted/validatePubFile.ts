import { ERROR_MESSAGE } from '@/constants/ErrorMessage';
import { PUBFILE_HEADERS } from '@/constants/PubFileHeaders';
import { readExcelCell } from '@/utils/readExcelCellData';
import * as XLSX from 'xlsx';

export async function validatePubFile(file: File, rowPrefix: string): Promise<string[]> {
    return new Promise((resolve) => {
        const errors: string[] = [];
        const arrayBuffer = new FileReader();
        arrayBuffer.readAsArrayBuffer(file);
        arrayBuffer.onload = async (e) => {
            const data = e.target?.result;
            const workbook = XLSX.read(data, { type: 'array' });
            // 1. Check for the presence of a specific worksheet/tab
            const sheetName = 'Export';
            if (!workbook.SheetNames.includes(sheetName)) {
                errors.push(ERROR_MESSAGE.MISSING_SHEET(sheetName));
            } else {
                const worksheet = workbook.Sheets[sheetName];
                // validate column headers
                PUBFILE_HEADERS.get(rowPrefix)?.headers.forEach((header) => {
                    const value = readExcelCell(worksheet, `${header.column}1`) + '';
                    if (header.name !== value) {
                        errors.push(ERROR_MESSAGE.INVALID_COLUMNHEADER(header.name, header.column));
                    }
                });
            }
            resolve(errors);
        };
    });
}
