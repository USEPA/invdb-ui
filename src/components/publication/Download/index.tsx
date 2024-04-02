import { FileDownload } from '@/components/common/FileDownload';
import { publicationService } from '@/services/publicationService';

export default function PublicationDownload({ ids }: { ids: number[] }) {
    const queryFunction = (fileIds: number[]) => publicationService().download(fileIds, 'json');
    return <FileDownload fileIds={ids} queryKeyName="pubDownloads" queryFunction={queryFunction} />;
}
