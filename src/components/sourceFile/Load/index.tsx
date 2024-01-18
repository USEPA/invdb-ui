import { YearUsecaseContext } from '@/context/YearUsecaseContext';
import { useContext, useEffect, useState } from 'react';

import { JobName } from '@/constants/JobName';
import { JobStatus } from '@/constants/JobStatus';
import { QUERY_KEY } from '@/constants/QueryKey';
import { jobService } from '@/services/jobService';
import { sourceFileService } from '@/services/sourceFileService';
import { getJobStatus } from '@/utils/jobUtil';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ISourceFile } from '@/models/ISourceFile';

export default function SourceFileLoad() {
    const context = useContext(YearUsecaseContext);
    const queryClient = useQueryClient();
    const [processRunning, setProcessRunning] = useState(false);
    const [status, setStatus] = useState('');
    const [noOfFiles, setNoOfFiles] = useState(0);
    const jobName: JobName = JobName.SrcfileLoad;
    const useCaseId = context.usecase.id;
    const year = context.year;
    const { data, isLoading, refetch } = useQuery({
        queryKey: QUERY_KEY.JOB_EVENT(jobName, useCaseId, year),
        queryFn: () => jobService().getJobEvent(jobName, useCaseId, year)
    });
    const querySourceFiles = useQuery({
        queryKey: QUERY_KEY.SOURCE_FILES(context.usecase.id, context.year),
        queryFn: () => sourceFileService().getSourceFiles(useCaseId, year)
    });
    useEffect(() => {
        let intervalId;
        console.log('inside useeffect');
        setStatus(getJobStatus(data));

        // Set up an interval to fetch data every 5 sec (5000 milliseconds)
        if (data && data.jobStatus === JobStatus.Inprogress) {
            console.log('inside setInterval');
            intervalId = setInterval(() => {
                refetch();
            }, 5000);
        }

        // Clean up the interval when the component is unmounted or when the condition changes
        return () => clearInterval(intervalId);
    }, [data]);
    useEffect(() => {
        const sourceFiles = querySourceFiles.data ? (querySourceFiles.data as ISourceFile[]) : [];
        let count = 0;
        sourceFiles.forEach((sf) => {
            if (!sf.processedDate) count++;
        });
        setNoOfFiles(count);
    }, [querySourceFiles, querySourceFiles.data]);
    const processFiles = useMutation({
        mutationFn: async () => {
            const resp = await sourceFileService().processSourceFiles(
                context.usecase.id,
                context.year
            );
            setStatus('Finished processing files.');
            setProcessRunning(false);
            return resp;
        },
        onError: (error) => {
            console.log(error);
            setStatus('Error occured processing files. Please check logs for more details.');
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
        setStatus('Process initiated....');
        processFiles.mutate();
    };
    if (isLoading) return <>Loading...</>;
    return (
        <div>
            <div>
                <b>Status: </b>
                {processFiles.isError || data.jobStatus === JobStatus.Error ? (
                    <span style={{ color: 'red' }}>{status}</span>
                ) : (
                    status
                )}
                <br />
                {data ? (
                    <p>( {noOfFiles} Data Files uploaded since last Data File processing ) </p>
                ) : (
                    <br />
                )}
            </div>
            <br />
            <Button size="small" onClick={handleFileProcess} disabled={processRunning}>
                Process Files
                {processRunning && <CircularProgress size={24} color="inherit" />}
            </Button>
        </div>
    );
}
