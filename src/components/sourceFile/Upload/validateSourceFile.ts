import * as XLSX from 'xlsx';
import { readExcelCell } from '@/utils/readExcelCellData';
import { ISourceName } from '@/models/ISourceName';
import { ERROR_MESSAGE } from '@/constants/ErrorMessage';
import { HEADER_ROW, SOURCEFILE_HEADERS } from '@/constants/SourceFileHeaders';
import { dimService } from '@/services/dimService';

const getSourceFileTemplate = (year: number) => {
    if (year >= 2025) { return 3; }
    return 2;
};

export async function validateSourceFile(
    file: File,
    sourceNames: ISourceName[],
    year: number,
    layerId: number
): Promise<string[]> {
    return new Promise((resolve) => {
        const template = getSourceFileTemplate(year);
        const errors: string[] = [];
        const arrayBuffer = new FileReader();
        arrayBuffer.readAsArrayBuffer(file);
        arrayBuffer.onload = async (e) => {
            const data = e.target?.result;
            const workbook = XLSX.read(data, { type: 'array' });
            // 1. Check for the presence of a specific worksheet/tab
            const sheetName = 'InvDB';
            if (!workbook.SheetNames.includes(sheetName)) {
                errors.push(ERROR_MESSAGE.MISSING_SHEET(sheetName));
            } else {
                const worksheet = workbook.Sheets[sheetName];
                if (template === 2) {
                    // 2. Cell C8:  Source - lookup in Dim_SourceFile_Names
                    const sourceName = readExcelCell(worksheet, 'c8')?.trim() + '';
                    if (sourceNames.findIndex((s) => s.name === sourceName.toLowerCase()) < 0) {
                        errors.push(ERROR_MESSAGE.INVALID_SOURCENAME(sourceName));
                    }
                    //3. Cell C11: Publication Year not equal to selected usecase year
                    const cellYear = readExcelCell(worksheet, 'c11');
                    if (cellYear !== year) {
                        errors.push(ERROR_MESSAGE.INVALID_YEAR(cellYear, year));
                    }
                }
                if (template === 3) {
                    // check sector, subsector, category combo for source name
                    const sector = readExcelCell(worksheet, 'b2')?.trim() + '';
                    const subsector = readExcelCell(worksheet, 'c2')?.trim() + '';
                    const category = readExcelCell(worksheet, 'd2')?.trim() + '';
                    const subcategory1 = readExcelCell(worksheet, 'e2')?.trim() + '';

                    const exists = await dimService().checkTemplate3DimSourceNameExists(layerId, year, sector, subsector, category, subcategory1);
                    if (exists === false) {
                        errors.push(ERROR_MESSAGE.MISSING_TEMPLATE_3_SOURCENAME(sector, subsector, category, subcategory1));
                    }
                }
                // validate column headers
                SOURCEFILE_HEADERS[template].forEach((header) => {
                    const value = readExcelCell(worksheet, `${header.column}${HEADER_ROW[template]}`) + '';
                    if (header.name !== value) {
                        errors.push(ERROR_MESSAGE.INVALID_COLUMNHEADER(header.name, header.column));
                    }
                });
            }
            resolve(errors);
        };
    });
}
