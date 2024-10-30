export interface IOnlineReportGwpComparison {
    reportId: number;
    reportRowId: number;
    rowGroup: string;
    rowSubgroup: string;
    rowTitle: string;
    firstGwp?: number;
    firstPercent?: number;
    firstAbsolute?: number;
    secondGwp?: number;
    secondPercent?: number;
    secondAbsolute?: number;
}
