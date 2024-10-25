export const ERROR_MESSAGE = {
    MISSING_SHEET: (sheetName: string) =>
        `The Excel file must contain the "${sheetName}" worksheet.`,
    INVALID_SOURCENAME: (sourceName: string) => `Invalid source name: ${sourceName}.`,
    MISSING_TEMPLATE_3_SOURCENAME: (sector: string, subsector: string, category: string, subcategory1: string) => 
        `No source name found with [sector, subsector, category and subcategory1] combo: [${sector}, ${subsector}, ${category}, ${subcategory1}]`,
    INVALID_YEAR: (cellYear: number, useCaseYear: number) =>
        `Publication Year ${cellYear} in excel doesn't match with the selected Year ${useCaseYear}`,
    INVALID_COLUMNHEADER: (header: string, position: string) =>
        `"${header}" is expected in Column: ${position.toUpperCase()} `,
    INVALID_FILE_FORMAT: (fileFormat: string, year: number) => `File format ${fileFormat} is not supported for year ${year}`,
    JSON_MISSING_HEADERS: (missingHeaders: string[]) => `JSON file is missing the following headers: ${missingHeaders.join(', ')}`,
    MISSING_TABLENAME: 'You must provide a Table name in the Table tab cell B2',
    MISSING_FORMULA: 'On the Queries Tab you must include the column header "Formula" in Cell C1',
    MISSING_AGGREGATESTO:
        'On the Queries Tab you must include the column header "AggregatesTo" in Cell A1'
};
