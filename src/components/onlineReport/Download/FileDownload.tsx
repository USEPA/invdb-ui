import BaseButton from '@/components/base/Button';
import { onlineReportService } from '@/services/onlineReportService';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { MdDownload } from 'react-icons/md';

export function FileDownload({ headers, data }) {
    const [loading, setLoading] = useState(false);
    const [isError, setIsError] = useState(false);
    const { refetch } = useQuery({
        queryKey: ['reporttabdownloads'],
        queryFn: () => onlineReportService().download(headers, data, 'excel'),
        enabled: false
    });

    const handleDownload = () => {
        setLoading(true);
    };

    useEffect(() => {
        if (loading) {
            const fetchDataAndUpdateState = () => {
                refetch({ throwOnError: true })
                    .then((res) => {
                        // Create a link and trigger the download
                        const url = window.URL.createObjectURL(new Blob([res.data]));
                        const link = document.createElement('a');
                        link.href = url;
                        link.setAttribute('download', `sample.xlsx`);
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
            fetchDataAndUpdateState();
        }
    }, [loading]);

    return (
        <div>
            {loading ? (
                <BaseButton
                    variant="text"
                    onClick={handleDownload}
                    disabled={true}
                    style={{ textTransform: 'none' }}
                >
                    Downloading...&nbsp;
                </BaseButton>
            ) : (
                <BaseButton
                    variant="text"
                    onClick={handleDownload}
                    style={{ textTransform: 'none', padding: '7px' }}
                >
                    <MdDownload />
                    Download
                </BaseButton>
            )}

            <Snackbar
                open={isError}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                autoHideDuration={6000}
                onClose={() => setIsError(false)}
            >
                <Alert onClose={() => setIsError(false)} severity="error" sx={{ width: '100%' }}>
                    Error downloading
                </Alert>
            </Snackbar>
        </div>
    );
}
