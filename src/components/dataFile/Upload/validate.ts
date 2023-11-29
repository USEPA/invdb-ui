import * as XLSX from 'xlsx';
import { readExcelCell } from '../../FileUpload/readExcelCellData';
import { Error } from '@/models/FileError';
import { ISourceName } from '@/models/ISourceName';

export async function validateDataFile(
    file: File,
    sourceNames: ISourceName[]
): Promise<{ errors: Error[]; data: { [key: string]: number | string } }> {
    return new Promise((resolve) => {
        const errors: Error[] = [];
        let value: { [key: string]: number | string };
        const arrayBuffer = new FileReader();
        arrayBuffer.readAsArrayBuffer(file);
        arrayBuffer.onload = (e) => {
            const data = e.target?.result;
            const workbook = XLSX.read(data, { type: 'array' });
            // 1. Check for the presence of a specific worksheet/tab
            const sheetName = 'InvDB';
            if (!workbook.SheetNames.includes(sheetName)) {
                errors.push(new Error(`The Excel file must contain the "${sheetName}" worksheet.`));
            } else {
                const worksheet = workbook.Sheets[sheetName];
                // 2. Cell C8:  Source - lookup in Dim_SourceFile_Names
                const sourceName = readExcelCell(worksheet, 'c8');
                if (sourceNames.findIndex((s) => s.name === sourceName) < 0) {
                    errors.push(
                        new Error('Invalid Source Name. Check list of allowed Source Names.')
                    );
                }
            }
            resolve({
                errors: errors,
                data: value
            });
        };
    });
}
