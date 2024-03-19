export const ERROR_MESSAGE = {
    MISSING_SHEET: (sheetName: string) =>
        `The Excel file must contain the "${sheetName}" worksheet.`,
    INVALID_SOURCENAME: (sourceName: string) => `Invalid source name: ${sourceName}.`,
    INVALID_YEAR: (cellYear: number, useCaseYear: number) =>
        `Publication Year ${cellYear} in excel doesn't match with the selected Year ${useCaseYear}`,
    INVALID_COLUMNHEADER: (header: string, position: string) =>
        `"${header}" is expected in Column: ${position.toUpperCase()} `,
    MISSING_TABLENAME: 'You must provide a Table name in the Table tab cell B2',
    MISSING_FORMULA: 'On the Queries Tab you must include the column header "Formula" in Cell C1',
    MISSING_AGGREGATESTO:
        'On the Queries Tab you must include the column header "AggregatesTo" in Cell A1'
};
