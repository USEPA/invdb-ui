export const ERROR_MESSAGE = {
    MISSING_SHEET: (sheetName: string) =>
        `The Excel file must contain the "${sheetName}" worksheet.`,
    INVALID_SOURCENAME: (sourceName: string) => `Invalid source name: ${sourceName}.`,
    MISSING_TEMPLATE_3_SOURCENAME: (sector: string, subsector: string, category: string, subcategory1: string) => 
        `No source name found with [sector, subsector, category, subcategory1] combo: [${sector}, ${subsector}, ${category}, ${subcategory1}]`,
    MISSING_TEMPLATE_3_CATEGORY: (category: string) => `No source name matching the category was found. The following category was provided in Row 2 :[${category}]. 
    Please review your data file to correct the category in Row 2 or ask an administrator to update table dim_source_name.`,
    MISSING_TEMPLATE_3_SUB_CATEGORY: (subcategory1: string) => `While the specified category has matched in this case 
    the sub_category must also match but it does not. The following subcategory was provided in Row 2: [${subcategory1}]. Please review your data file to correct the category/subcategory combo
    in Row 2 or ask an administrator to update table dim_source_name.`,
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
