export interface IArchivePackageRetrieve {
    id: number;
    archiveName: string;
    archiveDesc: string;
    eventTypeName: string;
    pkgAttachmentId: number;
    srcfileAttachmentIds: number[];
    lastCreatedDate: Date;
    lastCreatedBy: string;
}
