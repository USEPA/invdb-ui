import { IOnlineReportRowRecord } from '@/models/IOnlineReportRowRecord';

export function renderYearValue(reportRowRecords: IOnlineReportRowRecord[]) {
    reportRowRecords.forEach((reportRow) => {
        if (reportRow.emissionsKtYrMap) {
            for (const key in reportRow.emissionsKtYrMap) {
                let cellValue;
                const value = reportRow.emissionsKtYrMap[key];

                if (!value || value == 0) {
                    cellValue = '-';
                } else {
                    if (Math.abs(Math.round(value * 100)) <= 5) {
                        cellValue = '+';
                    } else {
                        cellValue = Math.round(value * 10) / 10;
                    }

                    if (cellValue < 0) {
                        cellValue = '(' + Math.abs(cellValue) + ')';
                    }
                }
                reportRow[key] = cellValue;
            }
        }
    });
}
