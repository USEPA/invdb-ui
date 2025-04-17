import { sourceFileService } from '@/services/sourceFileService';
import { FileDownload } from '@/components/common/FileDownload';

export default function SourceFileDownload({
    ids,
    queryEnabled = false,
    onComplete = () => {}
}: {
    ids: number[];
    queryEnabled?: boolean;
    onComplete?: () => void;
}) {
    const queryFunction = (fileIds: number[]) => sourceFileService().downloadSourceFiles(fileIds);
    return (
        <FileDownload
            fileIds={ids}
            queryKeyName="sourceFileAttachments"
            queryFunction={queryFunction}
            queryEnabled={queryEnabled}
            onComplete={onComplete}
        />
    );
}
