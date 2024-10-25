export interface IOnlineReportArComparison {
    reportId: number;
    reportRowId: number;
    rowGroup: string;
    rowSubgroup: string;
    rowTitle: string;
    emissionsMap: Map<string, any>;
    differenceMap: Map<string, any>;
    percentMap: Map<string, any>;
}
