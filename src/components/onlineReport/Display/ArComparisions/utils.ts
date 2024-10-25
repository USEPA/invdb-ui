import { IOnlineReportArComparison } from '@/models/IOnlineReportArComparison';
import { IOnlineReportRowRecord } from '@/models/IOnlineReportRowRecord';

export function initializeArComparisonRecords(
    reportRowRecords: IOnlineReportRowRecord[]
): IOnlineReportArComparison[] {
    return reportRowRecords.map((r) => ({
        reportId: r.reportId,
        reportRowId: r.reportRowId,
        rowGroup: r.rowGroup,
        rowSubgroup: r.rowSubgroup,
        rowTitle: r.rowTitle,
        emissionsMap: new Map<string, any>(),
        differenceMap: new Map<string, any>(),
        percentMap: new Map<string, any>()
    }));
}
