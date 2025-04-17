export interface ISourceFileAttachment {
    attachmentId: number;
    attachmentName: string;
    loadedDate: Date;
    loadedBy: string;
    hasError: boolean;
    processedDate: Date;
    lastSrcfileLinkedDt: Date;
}
