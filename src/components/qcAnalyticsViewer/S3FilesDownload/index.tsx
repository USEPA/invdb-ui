import BaseButton from '@/components/base/Button';
import { adminService } from '@/services/adminService';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import Snackbar from '@mui/material/Snackbar';
import Tooltip from '@mui/material/Tooltip';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { MdDownload } from 'react-icons/md';

export default function QcAnalyticsS3FilesDownload({ folderName }: { folderName: string }) {
    const [isLoading, setLoading] = useState(false);
    const [isError, setIsError] = useState(false);
    const { refetch } = useQuery({
        queryKey: [`s3Files-${folderName}`],
        queryFn: () => adminService().getS3FilesForQcAnalytics(folderName),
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
                console.error('Error fectching data:', error);
            });
    };
    const downloadFiles = () => {
        setLoading(true);
        fetchDataAndUpdateState();
    };
    return (
        <>
            <Tooltip title="Dowload specification, baseline and comparator files from S3">
                <BaseButton
                    variant="text"
                    onClick={downloadFiles}
                    style={{ textTransform: 'none' }}
                    disabled={isLoading}
                    startIcon={isLoading ? <CircularProgress size={20} color="inherit" /> : ''}
                >
                    <MdDownload />
                </BaseButton>
            </Tooltip>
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
        </>
    );
}
