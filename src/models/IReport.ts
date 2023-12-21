export interface IReport {
    reportId: number;
    reportName: string;
    processedDate: Date;
    attachmentName: string;
    reportingYear: number;
    loadedDate: Date;
    loadedBy: string;
    hasError: boolean;
    isValidated: boolean;
}
