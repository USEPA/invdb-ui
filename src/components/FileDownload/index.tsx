import { dataFileService } from '@/services/dataFileService';
import Button from '@mui/material/Button';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import { MdDownload } from 'react-icons/md';

export function FileDownload({ attachmentIds }: { attachmentIds: number[] }) {
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);
    const { refetch } = useQuery({
        queryKey: ['sourceFileAttachments', attachmentIds],
        queryFn: () => dataFileService().downloadSourceFiles(attachmentIds),
        enabled: false
    });

    const handleDownload = () => {
        if (attachmentIds.length <= 0) return alert('Please select atleast one file to download');
        setIsLoading(true);
    };

    useEffect(() => {
        if (isLoading) {
            const fetchDataAndUpdateState = () => {
                try {
                    refetch().then((res) => {
                        // Create a link and trigger the download
                        const url = window.URL.createObjectURL(
                            new Blob([res.data], { type: 'application/zip' })
                        );
                        const link = document.createElement('a');
                        link.href = url;
                        link.setAttribute('download', 'dataFiles.zip');
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                    });
                } catch (error) {
                    setIsError(true);
                    console.error('Error fectching data:', error);
                } finally {
                    setIsLoading(false);
                }
            };
            fetchDataAndUpdateState();
        }
    }, [isLoading, refetch]);

    return (
        <div
            style={{
                display: 'flex',
                justifyContent: 'flex-start',
                alignItems: 'center',
                padding: '10px'
            }}
        >
            <Button
                variant="text"
                onClick={handleDownload}
                disabled={isLoading}
                style={{ textTransform: 'none' }}
            >
                <MdDownload /> Download Selected&nbsp;
                {isLoading && <CircularProgress size={24} color="inherit" />}
            </Button>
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
        </div>
    );
}
