import { IOnlineReportArComparison } from '@/models/IOnlineReportArComparison';
import { IOnlineReportRowRecord } from '@/models/IOnlineReportRowRecord';

export function constructFlattenedData(
    reportRowRecords: IOnlineReportRowRecord[] | IOnlineReportArComparison[],
    mapField: string
) {
    return reportRowRecords.map((r) => {
        const transformedObj: { [key: string]: any } = {
            reportId: r.reportId,
            reportRowId: r.reportRowId,
            rowGroup: r.rowGroup,
            rowSubgroup: r.rowSubgroup,
            rowTitle: r.rowTitle
        };
        if (r[mapField] instanceof Map) {
            r[mapField].forEach((value, key) => {
                transformedObj[key] = value;
            });
        }
        return transformedObj;
    });
}
