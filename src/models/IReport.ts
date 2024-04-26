export interface IReport {
    reportId: number;
    reportName: string;
    processedDate: Date;
    processedBy: string;
    attachmentName: string;
    reportingYear: number;
    loadedDate: Date;
    loadedBy: string;
    hasError: boolean;
    isValidated: boolean;
}
