export interface IDimReport {
    reportId: number;
    reportName: string;
    reportTitle: string;
    reportRowsHeader: string;
    reportRefreshDate: string;
    refreshStatus: string;
    reportingYear: number;
    reportLastGenerated: string;
    tabs?: { tabName: string; tabLabel: string }[];
}
