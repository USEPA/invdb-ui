import * as XLSX from 'xlsx';
import { readExcelCell } from '../../FileUpload/readExcelCellData';
import { ISourceName } from '@/models/ISourceName';
import { ERROR_MESSAGES } from '@/constants/ErrorMessages';
import { DATAFILE_HEADERS } from '@/constants/DatafileHeaders';

export async function validateDataFile(
    file: File,
    sourceNames: ISourceName[],
    year: number
): Promise<{ errors: string[]; data: { [key: string]: number | string } }> {
    return new Promise((resolve) => {
        const errors: string[] = [];
        let value: { [key: string]: number | string };
        const arrayBuffer = new FileReader();
        arrayBuffer.readAsArrayBuffer(file);
        arrayBuffer.onload = async (e) => {
            const data = e.target?.result;
            const workbook = XLSX.read(data, { type: 'array' });
            // 1. Check for the presence of a specific worksheet/tab
            const sheetName = 'InvDB';
            if (!workbook.SheetNames.includes(sheetName)) {
                errors.push(ERROR_MESSAGES.MISSING_SHEET(sheetName));
            } else {
                const worksheet = workbook.Sheets[sheetName];
                // 2. Cell C8:  Source - lookup in Dim_SourceFile_Names
                const sourceName = readExcelCell(worksheet, 'c8');
                if (sourceNames.findIndex((s) => s.name === sourceName) < 0) {
                    errors.push(ERROR_MESSAGES.INVALID_SOURCENAME(sourceName));
                }
                //3. Cell C11: Publication Year not equal to selected usecase year
                const cellYear = readExcelCell(worksheet, 'c11');
                if (cellYear !== year) {
                    errors.push(ERROR_MESSAGES.INVALID_YEAR(cellYear, year));
                }
                // validate column headers
                DATAFILE_HEADERS.forEach((header) => {
                    const value = readExcelCell(worksheet, `${header.column}16`) + '';
                    if (header.name !== value) {
                        errors.push(
                            ERROR_MESSAGES.INVALID_COLUMNHEADER(header.name, header.column)
                        );
                    }
                });
            }
            resolve({
                errors: errors,
                data: value
            });
        };
    });
}
