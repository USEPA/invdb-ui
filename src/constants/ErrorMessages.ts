export const ERROR_MESSAGES = {
    MISSING_SHEET: (sheetName: string) =>
        `The Excel file must contain the "${sheetName}" worksheet.`,
    INVALID_SOURCENAME: (sourceName: string) => `Invalid source name: ${sourceName}.`,
    INVALID_YEAR: (cellYear: number, useCaseYear: number) =>
        `Publication Year ${cellYear} in excel doesn't match with the selected Year ${useCaseYear}`,
    INVALID_COLUMNHEADER: (header: string, position: string) =>
        `"${header}" is expected in Column: ${position.toUpperCase()} `
};
