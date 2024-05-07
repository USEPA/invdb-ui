import { QUERY_KEY } from '@/constants/QueryKey';
import { archiveService } from '@/services/archiveService';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

export default function PackageDownload({
    id,
    archiveAttachmentId
}: {
    id: number;
    archiveAttachmentId: number;
    // downloadOption: 'srcfiles' | 'non-srcfiles' | 'both';
}) {
    // const queryFunction = () => archiveService().download(id);
    const [isError, setIsError] = useState(false);
    const queryLoadArchiveAttachment = useQuery({
        queryKey: QUERY_KEY.ARCHIVE_ATTACHMENT(id),
        queryFn: () => archiveService().download(id, archiveAttachmentId),
        enabled: false
    });
    if (isLoading) return <div>Loading...</div>;
    try {
        // Create a link and trigger the download
        const url = window.URL.createObjectURL(new Blob([data], { type: 'application/zip' }));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `archivePackage.zip`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } catch (error) {
        setIsError(true);
        console.error('Error fectching data:', error);
    }
    return (
        <Snackbar
            open={isError}
            anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            autoHideDuration={6000}
            onClose={() => setIsError(false)}
        >
            <Alert onClose={() => setIsError(false)} severity="error" sx={{ width: '100%' }}>
                Error downloading attachments
            </Alert>
        </Snackbar>
    );
}
