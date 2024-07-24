import { IOnlineReportOutput } from "./IOnlineReportOutput";

export interface IDimReportRow {
    reportId: number;
    reportRowId: number;
    rowGroup: string;
    rowSubgroup: string;
    rowTitle: string;
    queryFromulaId: number;
    queryFormula: string;
    queryFormulaParameters: {
        [key: string]: string;
    };
    emissions: IOnlineReportOutput[];
}
