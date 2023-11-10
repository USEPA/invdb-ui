export interface IAttachment {
    attachmentId?: number;
    attachmentName: string;
    attachmentType: string;
    attachmentSize: number;
    content?: Uint8Array;
}
