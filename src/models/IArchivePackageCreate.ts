import { IArchiveObject } from './IArchiveObject';

export interface IArchivePackageCreate {
    archivePackageId?: number | null;
    archiveName: string;
    archiveDesc: string;
    eventTypeId: number;
    archiveObjects: IArchiveObject[];
}
