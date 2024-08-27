import { IOnlineReportOutput } from "./IOnlineReportOutput";

export interface IDimQCReportRow {
    reportId: number;
    reportRowId: number;
    rowGroup: string;
    rowSubgroup: string;
    rowTitle: string;
    totalsFlag: string;
    queryFromulaId: number;
    queryFormula: string;
    queryFormulaParameters: {
        [key: string]: string;
    };
    emissionsMap: Map<string, number>;
}
