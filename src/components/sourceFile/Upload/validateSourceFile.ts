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

const validateExcel = async (data, sourceNames: ISourceName[], year: number, layerId: number) => {
    const template = getSourceFileTemplate(year);
    const errors: string[] = [];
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
            //const sector = readExcelCell(worksheet, 'b2')?.trim() + '';
            //const subsector = readExcelCell(worksheet, 'c2')?.trim() + '';
            const category = readExcelCell(worksheet, 'd2')?.trim() + '';
            const subcategory1 = readExcelCell(worksheet, 'e2')?.trim() + '';
                
            const result = await dimService().checkDimSourceNameExists(layerId, year, category, subcategory1);
            console.log("got the result back")
            console.log("foundcategory" + result.foundcategory );
            console.log("foundsubcategory" + result.foundsubcategory);
            if(result) {
                if (result.foundcategory > 1 && result.foundsubcategory == 0) {
                    errors.push(ERROR_MESSAGE.MISSING_TEMPLATE_3_SUB_CATEGORY(subcategory1))
                } else if (result.foundcategory == 0) {
                    errors.push(ERROR_MESSAGE.MISSING_TEMPLATE_3_CATEGORY(subcategory1))
                }
            } else {
                errors.push(ERROR_MESSAGE.MISSING_TEMPLATE_3_CATEGORY(subcategory1))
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
    
    return errors;
};

const validateCsv = async (data, year: number, layerId: number) => {
    const template = getSourceFileTemplate(year);
    const errors: string[] = [];

    if (template !== 3) {
        errors.push(ERROR_MESSAGE.INVALID_FILE_FORMAT('.csv', year));
        return errors;
    }

    const workbook = XLSX.read(data, { type: 'string' });
    const sheetName = workbook.SheetNames[0];  // Getting the first sheet
    const worksheet = workbook.Sheets[sheetName];

    // check sector, subsector, category combo for source name
    const sector = readExcelCell(worksheet, 'b2')?.trim() + '';
    const subsector = readExcelCell(worksheet, 'c2')?.trim() + '';
    const category = readExcelCell(worksheet, 'd2')?.trim() + '';
    const subcategory1 = readExcelCell(worksheet, 'e2')?.trim() + '';

    const exists = await dimService().checkTemplate3DimSourceNameExists(layerId, year, sector, subsector, category, subcategory1);
    if (exists === false) {
        errors.push(ERROR_MESSAGE.MISSING_TEMPLATE_3_SOURCENAME(sector, subsector, category, subcategory1));
    }
    // validate column headers
    SOURCEFILE_HEADERS[template].forEach((header) => {
        const value = readExcelCell(worksheet, `${header.column}${HEADER_ROW[template]}`) + '';
        if (header.name !== value) {
            errors.push(ERROR_MESSAGE.INVALID_COLUMNHEADER(header.name, header.column));
        }
    });
    
    return errors;
};

const validateJson = async (data, year: number, layerId: number) => {
    const template = getSourceFileTemplate(year);
    const errors: string[] = [];

    if (template !== 3) {
        errors.push(ERROR_MESSAGE.INVALID_FILE_FORMAT('.json', year));
        return errors;
    }

    const text = new TextDecoder().decode(data);

    let json;
    try {
        json = JSON.parse(text);
    } catch (error) {
        console.error('Error parsing JSON:', error);
    }

    if (json !== undefined) {
        console.log(json);
        const row1 = json[0];

        // validate column headers
        const missingHeaders = SOURCEFILE_HEADERS[template].map(x => x.name).filter(col => !Object.keys(row1).includes(col));
        if (missingHeaders.length > 0) {
            errors.push(ERROR_MESSAGE.JSON_MISSING_HEADERS(missingHeaders));
        }

        // check sector, subsector, category combo for source name
        const sector = row1['Sector'];
        const subsector = row1['Subsector'];
        const category = row1['Category'];
        const subcategory1 = row1['Subcategory1'];

        const exists = await dimService().checkTemplate3DimSourceNameExists(layerId, year, sector, subsector, category, subcategory1);
        if (exists === false) {
            errors.push(ERROR_MESSAGE.MISSING_TEMPLATE_3_SOURCENAME(sector, subsector, category, subcategory1));
        }
    }

    return errors;
};

export async function validateSourceFile(
    file: File,
    sourceNames: ISourceName[],
    year: number,
    layerId: number
): Promise<string[]> {
    const isCsv = file.type === 'text/csv';
    const isJson = file.type === 'application/json';

    return new Promise((resolve) => {
        let errors: string[] | Promise<string[]> = [];
        const arrayBuffer = new FileReader();
        arrayBuffer.readAsArrayBuffer(file);
        arrayBuffer.onload = async (e) => {
            const data = e.target?.result;
            if (isCsv) {
                errors = validateCsv(data, year, layerId);
            } else if (isJson) {
                errors = validateJson(data, year, layerId);
            } else {
                errors = validateExcel(data, sourceNames, year, layerId);
            }

            resolve(errors);
        };
    });
}
