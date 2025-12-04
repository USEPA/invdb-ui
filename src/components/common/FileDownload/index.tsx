import BaseButton from '@/components/base/Button';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { MdDownload } from 'react-icons/md';
import ErrorDisplay from '../ErrorDisplay';

export function FileDownload({
    fileIds,
    queryKeyName,
    queryFunction,
    queryEnabled = false,
    onComplete = () => {},
    errorMessage = 'Please select at least one file to download',
    disabled = false,
    filename = '',
    title = 'Download File',
    buttonLabel = 'Download Selected'
}: {
    fileIds: number[];
    queryKeyName: string;
    queryFunction: (ids: number[]) => Promise<any>;
    queryEnabled?: boolean;
    onComplete?: () => void;
    errorMessage?: string;
    disabled?: boolean;
    filename?: string;
    title?: string;
    buttonLabel?: string;
}) {
    const [loading, setLoading] = useState(queryEnabled);
    const [isError, setIsError] = useState(false);
    const [error, setError] = useState(null);
    const { refetch } = useQuery({
        queryKey: [queryKeyName, fileIds],
        queryFn: () => queryFunction(fileIds),
        enabled: false
    });

    const handleDownload = () => {
        if (fileIds && fileIds.length <= 0) return alert(errorMessage);
        setLoading(true);
    };

    if (filename.length == 0) {
        filename = queryKeyName;
    }

    useEffect(() => {
        if (loading) {
            const fetchDataAndUpdateState = () => {
                refetch({ throwOnError: true })
                    .then((res) => {
                        // Create a link and trigger the download
                        const url = window.URL.createObjectURL(
                            new Blob([res.data], { type: 'application/zip' })
                        );
                        const link = document.createElement('a');
                        link.href = url;
                        link.setAttribute('download', `${filename}.zip`);
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                        setLoading(false);
                        onComplete();
                    })
                    .catch((error) => {
                        setIsError(true);
                        setLoading(false);
                        setError(error);
                    });
            };
            fetchDataAndUpdateState();
        }
    }, [loading]);

    return (
        <div title={title}>
            {!queryEnabled && (
                <>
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
                            disabled={disabled}
                            style={{ textTransform: 'none', padding: '7px' }}
                        >
                            <MdDownload />
                            {buttonLabel}
                        </BaseButton>
                    )}
                </>
            )}
            <Snackbar
                open={isError}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                autoHideDuration={6000}
                onClose={() => setIsError(false)}
            >
                <Alert onClose={() => setIsError(false)} severity="error" sx={{ width: '100%' }}>
                    Error downloading {queryKeyName}.zip
                    <ErrorDisplay error={error} />
                </Alert>
            </Snackbar>
        </div>
    );
}
