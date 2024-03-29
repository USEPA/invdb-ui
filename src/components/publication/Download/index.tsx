import { sourceFileService } from '@/services/sourceFileService';
import { FileDownload } from '@/components/common/FileDownload';

export default function PublicationDownload({ ids }: { ids: number[] }) {
    const queryFunction = (fileIds: number[]) => sourceFileService().downloadSourceFiles(fileIds);
    return (
        <FileDownload
            fileIds={ids}
            queryKeyName="sourceFileAttachments"
            queryFunction={queryFunction}
        />
    );
}
