import ErrorDisplay from '@/components/common/ErrorDisplay';
import { QUERY_KEY } from '@/constants/QueryKey';
import { IApiErrorResponse } from '@/models/IApiErrorResponse';
import { archiveService } from '@/services/archiveService';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

export default function PackageDownload({
    attachmentId,
    attachmentName,
    onComplete = () => {}
}: {
    attachmentId: number;
    attachmentName: string;
    onComplete?: () => void;
}) {
    const [isError, setIsError] = useState(false);
    const [err, setErr] = useState<IApiErrorResponse | null>(null);
    const { data, isLoading, error } = useQuery({
        queryKey: QUERY_KEY.ARCHIVE_ATTACHMENT(attachmentId),
        queryFn: () => archiveService().download(attachmentId)
    });
    useEffect(() => {
        if (!isLoading) {
            if (error) {
                setIsError(true);
                setErr(error as IApiErrorResponse);
                onComplete();
            } else {
                // Create a link and trigger the download
                const url = window.URL.createObjectURL(
                    new Blob([data], { type: 'application/zip' })
                );
                const link = document.createElement('a');
                link.href = url;
                link.setAttribute('download', `${attachmentName}.zip`);
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                onComplete();
            }
        }
    }, [isLoading, data]);
    return (
        <Snackbar
            open={isError}
            anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            autoHideDuration={6000}
            onClose={() => setIsError(false)}
        >
            <Alert onClose={() => setIsError(false)} severity="error" sx={{ width: '100%' }}>
                Error downloading attachments
                <ErrorDisplay error={err} />
            </Alert>
        </Snackbar>
    );
}
