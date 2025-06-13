import { IDimReportRow } from '@/models/IDimReportRow';

export function reportRowUtil(filterValue: string) {
    const setDisplayRows = (
        reportRow: IDimReportRow,
        displayRows: IDimReportRow[],
        flaggedKeys?: Set<string>
    ) => {
        let addRow = false;
        if (reportRow.emissionsMap) {
            for (const key in reportRow.emissionsMap) {
                reportRow[key] = reportRow.emissionsMap[key].toExponential(4);
                if (
                    reportRow[key] &&
                    Number.parseFloat(reportRow[key]) >= Number.parseFloat(filterValue)
                ) {
                    if (
                        flaggedKeys &&
                        Number.parseFloat(reportRow[key]) > Number.parseFloat(filterValue)
                    ) {
                        if (!flaggedKeys.has(key)) {
                            flaggedKeys.add(key);
                        }
                    }
                    addRow = true;
                }
            }
            if (addRow || reportRow.rowGroup === reportRow.rowTitle) {
                displayRows.push(reportRow);
            }
        }
    };
    return {
        setDisplayRows
    };
}
