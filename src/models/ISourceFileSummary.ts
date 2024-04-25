export interface ISourceFileSummary {
    missingFiles: number;
    filesWithErrors: number;
    filesWithoutErrors: number;
    lastUploadDate: Date;
    lastUploadBy: string;
    lastProcessedDate: Date;
    lastProcessedBy: string;
}
