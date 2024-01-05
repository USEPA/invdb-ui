export interface ISourceFile {
    sourceFileId: number;
    sourceNameId: number;
    sourceName: string;
    sectorName: string;
    processedDate: Date;
    attachmentId: number;
    attachmentName: string;
    reportingYear: number;
    loadedDate: Date;
    hasError: boolean;
    isValidated: boolean;
    lastAttchLinkedDt: Date;
}
