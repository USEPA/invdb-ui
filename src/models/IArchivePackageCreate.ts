import { IArchiveObject } from './IArchiveObject';

export interface IArchivePackageCreate {
    archiveName: string;
    archiveDesc: string;
    eventTypeId: number;
    archiveObjects: IArchiveObject[];
}
