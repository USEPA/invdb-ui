import { IOnlineReportGwpComparison } from '@/models/IOnlineReportGwpComparison';
import { IOnlineReportRowRecord } from '@/models/IOnlineReportRowRecord';

export function initializeGwpComparisonRecords(
    reportRowRecords: IOnlineReportRowRecord[]
): IOnlineReportGwpComparison[] {
    return reportRowRecords.map((r) => ({
        reportId: r.reportId,
        reportRowId: r.reportRowId,
        rowGroup: r.rowGroup,
        rowSubgroup: r.rowSubgroup,
        rowTitle: r.rowTitle
    }));
}

export function getFormattedValue(value: number | undefined, field: string) {
    let formattedValue;
    if (value === null || value === undefined) {
        formattedValue = '';
    } else {
        const absValue = Math.abs(value);
        formattedValue = Number.isInteger(absValue)
            ? absValue.toLocaleString()
            : absValue.toFixed(1).toLocaleString();
        if (field.toLowerCase().endsWith('percent')) {
            formattedValue = formattedValue + '%';
        }
        if (value < 0) {
            formattedValue = `(${formattedValue})`;
        }
    }
    return formattedValue;
}
