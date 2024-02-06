import { ValidationStatus } from '@/constants/ValidationStatus';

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
    validationStatus: ValidationStatus;
    lastAttchLinkedDt: Date;
}
