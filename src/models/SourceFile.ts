import { IAttachment } from './IAttachment';
import { ISourceName } from './ISourceName';

export interface SourceFile {
    sourceId: number;
    sourceName: ISourceName;
    uploadNotes: string;
    attachment: IAttachment;
    reportingYear: number;
    layerId: number;
    createdDate: Date;
    createdUserId: number;
    lastUpdatedDate: Date;
    lastUpdatedUserId: number;
}
