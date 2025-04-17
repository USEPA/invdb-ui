import BaseButton from '@/components/base/Button';
import { IExportFormat } from '@/models/IExportFormat';
import { onlineReportService } from '@/services/onlineReportService';
import { qualityAnalyticsService } from '@/services/qualityAnalyticsService';
import { CircularProgress } from '@mui/material';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { MdDownload } from 'react-icons/md';

export function ExcelDownload({ folderName }: { folderName: string }) {
    const [loading, setLoading] = useState(false);
    const [isError, setIsError] = useState(false);
    const { refetch } = useQuery({
        queryKey: [`s3Files-${folderName}-excel`],
        queryFn: () => qualityAnalyticsService().downloadExcel(folderName),
        enabled: false
    });

    const handleDownload = () => {
        setLoading(true);
    };
    const fetchDataAndUpdateState = () => {
        refetch({ throwOnError: true })
            .then((res) => {
                // Create a link and trigger the download
                const url = window.URL.createObjectURL(new Blob([res.data]));
                const link = document.createElement('a');
                link.href = url;
                link.setAttribute('download', `qc_analytics_${folderName}.xlsx`);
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

    useEffect(() => {
        if (loading) {
            fetchDataAndUpdateState();
        }
    }, [loading]);

    return (
        <div>
            <BaseButton
                variant="text"
                onClick={handleDownload}
                style={{ textTransform: 'none' }}
                disabled={loading}
                startIcon={loading ? <CircularProgress size={20} color="inherit" /> : ''}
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
                    Error downloading
                </Alert>
            </Snackbar>
        </div>
    );
}
