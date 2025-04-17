export interface IPublicationObject {
    pubObjectId: number;
    pubVersionId: number;
    pubVersionName: string;
    pubId: number;
    rowName: string;
    rowPrefix: string;
    prepareButtonText: string;
    prepareButtonScript: string;
    refineButtonText: string;
    refineButtonScript: string;
    rawTablename: string;
    totalRecordsRaw: number;
    lastImportDate: Date;
    lastImportBy: string;
    refinedTablename: string;
    lastRefinedDate: Date;
    lastRefinedBy: string;
}
