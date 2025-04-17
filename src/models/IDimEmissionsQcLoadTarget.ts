export interface IDimEmissionsQcLoadTarget {
    emissionsQcLoadTargetId: number;
    sourceNameId: number;
    sourceName: string;
    reportingYr: number;
    targetTab: string;
    rowTitleCell: string;
    anticipatedRowTitle: string;
    dateRef1990: string;
    emissionParameters: {
        [key: string]: string;
    };
    reportRowId: number;
    reportId: number;
    rowGroup: string;
    rowSubgroup: string;
    rowTitle: string;
}
