import { FileDownload } from '@/components/common/FileDownload';
import { reportService } from '@/services/reportService';

export default function ReportDownload({ ids }: { ids: number[] }) {
    const queryFunction = (fileIds: number[]) => reportService().downloadReports(fileIds);
    return (
        <FileDownload
            fileIds={ids}
            queryKeyName="reportAttachments"
            queryFunction={queryFunction}
        />
    );
}
