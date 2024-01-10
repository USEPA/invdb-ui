import { useContext, useState } from 'react';
import { YearUsecaseContext } from '@/context/YearUsecaseContext';

import { sourceFileService } from '@/services/sourceFileService';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEY } from '@/constants/QueryKey';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';

export default function SourceFileProcess() {
    const context = useContext(YearUsecaseContext);
    const queryClient = useQueryClient();
    const [processRunning, setProcessRunning] = useState(false);
    const [status, setStatus] = useState('welcome');
    const processFiles = useMutation({
        mutationFn: async () => {
            const resp = await sourceFileService().processSourceFiles(
                context.usecase.id,
                context.year
            );
            setStatus('Finished...');
            setProcessRunning(false);
            return resp;
        },
        onError: (error) => {
            console.log(error);
            setStatus('Error occured processing data files. Please check logs for more details.');
            setProcessRunning(false);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: QUERY_KEY.SOURCE_FILES(context.usecase.id, context.year)
            });
        }
    });
    const handleFileProcess = () => {
        setProcessRunning(true);
        setStatus('Process running....');
        processFiles.mutate();
    };
    return (
        <div>
            <div>
                <b>Status: </b>
                {processFiles.isError ? <span style={{ color: 'red' }}>{status}</span> : status}
            </div>
            <Button size="small" onClick={handleFileProcess} disabled={processRunning}>
                Process Files
                {processRunning && <CircularProgress size={24} color="inherit" />}
            </Button>
        </div>
    );
}
