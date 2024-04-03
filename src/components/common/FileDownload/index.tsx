import BaseButton from '@/components/base/Button';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import Snackbar from '@mui/material/Snackbar';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { MdDownload } from 'react-icons/md';

export function FileDownload({
    fileIds,
    queryKeyName,
    queryFunction
}: {
    fileIds: number[];
    queryKeyName: string;
    queryFunction: (ids: number[]) => Promise<any>;
}) {
    const [loading, setLoading] = useState(false);
    const [isError, setIsError] = useState(false);
    const { refetch } = useQuery({
        queryKey: [queryKeyName, fileIds],
        queryFn: () => queryFunction(fileIds),
        enabled: false
    });

    const handleDownload = () => {
        if (fileIds && fileIds.length <= 0)
            return alert('Please select atleast one file to download');
        setLoading(true);
        alert('handleDownload: ' + loading);
    };

    useEffect(() => {
        alert('inside useEffect: ' + loading);
        if (loading) {
            const fetchDataAndUpdateState = () => {
                try {
                    refetch({ throwOnError: true }).then((res) => {
                        // Create a link and trigger the download
                        const url = window.URL.createObjectURL(
                            new Blob([res.data], { type: 'application/zip' })
                        );
                        const link = document.createElement('a');
                        link.href = url;
                        link.setAttribute('download', `${queryKeyName}.zip`);
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                        setLoading(false);
                    });
                } catch (error) {
                    setIsError(true);
                    setLoading(false);
                    console.error('Error fectching data:', error);
                }
            };
            fetchDataAndUpdateState();
        }
    }, [loading, refetch]);

    return (
        // <div
        //     style={{
        //         display: 'flex',
        //         justifyContent: 'flex-start',
        //         alignItems: 'center',
        //         padding: '10px'
        //     }}
        // >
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
                    style={{ textTransform: 'none' }}
                >
                    <MdDownload /> Download Selected&nbsp;
                </BaseButton>
            )}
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
