export interface IOnlineReportRowRecord {
    reportId: number;
    reportRowId: number;
    rowGroup: string;
    rowSubgroup: string;
    rowTitle: string;
    emissionsMap: Map<string, any>;
    emissionsChangeMap: Map<string, any>;
    emissionsKtYrMap: Map<string, any>;
}
