export interface IArchivePackageRetrieve {
    id: number;
    archiveName: string;
    archiveDesc: string;
    eventTypeName: string;
    archiveAttachmentId: number;
    srcfileAttachmentIds: number[];
    lastCreatedDate: Date;
    lastCreatedBy: string;
    isDownloading: boolean;
    filesToDownload: number;
}
