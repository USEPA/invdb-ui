export interface IDimReportRow {
    reportRowId: number;
    rowGroup: string;
    rowSubgroup: string;
    rowTitle: string;
    queryFromulaId: number;
    queryFormula: string;
    queryFormulaParameters: {
        [key: string]: string;
    };
}
