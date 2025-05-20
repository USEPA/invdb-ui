import BaseButton from '@/components/base/Button';
import ErrorDisplay from '@/components/common/ErrorDisplay';
import { adminService } from '@/services/adminService';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import Snackbar from '@mui/material/Snackbar';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { MdDownload } from 'react-icons/md';

export default function QcAnalyticsS3FilesDownload({
    folderName,
    recalcJobStatus,
    outlierJobStatus
}: {
    folderName: string;
    recalcJobStatus: string;
    outlierJobStatus: string;
}) {
    const [isLoading, setLoading] = useState(false);
    const [isError, setIsError] = useState(false);
    const [error, setError] = useState(null);
    const { refetch } = useQuery({
        queryKey: [`s3Files-${folderName}`],
        queryFn: () =>
            adminService().getS3FilesForQcAnalytics(folderName, recalcJobStatus, outlierJobStatus),
        enabled: false
    });
    const fetchDataAndUpdateState = () => {
        refetch({ throwOnError: true })
            .then((res) => {
                // Create a link and trigger the download
                const url = window.URL.createObjectURL(
                    new Blob([res.data], { type: 'application/zip' })
                );
                const link = document.createElement('a');
                link.href = url;
                link.setAttribute('download', `${folderName}.zip`);
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                setLoading(false);
            })
            .catch((error) => {
                setIsError(true);
                setLoading(false);
                setError(error);
            });
    };
    const downloadFiles = () => {
        setLoading(true);
        fetchDataAndUpdateState();
    };
    return (
        <>
            <BaseButton
                variant="text"
                onClick={downloadFiles}
                style={{ textTransform: 'none' }}
                disabled={isLoading}
                startIcon={isLoading ? <CircularProgress size={20} color="inherit" /> : ''}
            >
                <MdDownload />
            </BaseButton>
            <Snackbar
                open={isError}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                autoHideDuration={6000}
                onClose={() => setIsError(false)}
            >
                <Alert onClose={() => setIsError(false)} severity="error" sx={{ width: '100%' }}>
                    Error downloading attachments
                    <ErrorDisplay error={error} />
                </Alert>
            </Snackbar>
        </>
    );
}
