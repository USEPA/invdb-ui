import { useEffect, useRef, useState } from 'react';

import BaseButton from '@/components/base/Button';
import { JobName } from '@/constants/JobName';
import { JobStatus } from '@/constants/JobStatus';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { ISourceFile } from '@/models/ISourceFile';
import { jobService } from '@/services/jobService';
import { sourceFileService } from '@/services/sourceFileService';
import { getJobStatus } from '@/utils/jobUtil';
import CircularProgress from '@mui/material/CircularProgress';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

export default function SourceFileLoad() {
    const { usecase, year } = useYearUsecase();
    const queryClient = useQueryClient();
    const intervalId = useRef<NodeJS.Timeout>();
    const [processRunning, setProcessRunning] = useState(false);
    const [status, setStatus] = useState('');
    const [noOfFiles, setNoOfFiles] = useState(0);
    const jobName: JobName = JobName.SrcfileLoad;
    const jobEvents = useQuery({
        queryKey: QUERY_KEY.JOB_EVENT(jobName, usecase.id, year),
        queryFn: () => jobService().getJobEvent(jobName, usecase.id, year)
    });
    const querySourceFiles = useQuery({
        queryKey: QUERY_KEY.SOURCE_FILES(usecase.id, year),
        queryFn: () => sourceFileService().getSourceFiles(usecase.id, year)
    });
    useEffect(() => {
        setStatus(getJobStatus(jobEvents.data));

        // Set up an interval to fetch data every 5sec
        if (processRunning) {
            intervalId.current = setInterval(() => {
                jobEvents.refetch();
            }, 5000);
        }
        // Clean up the interval when the component is unmounted or when the condition changes
        return () => clearInterval(intervalId.current);
    }, [jobEvents, processRunning]);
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
            const resp = await sourceFileService().processSourceFiles(usecase.id, year);
            jobEvents.data.jobStatus = JobStatus.Complete;
            setProcessRunning(false);
            return resp;
        },
        onError: (error) => {
            console.log(error);
            jobEvents.data.jobStatus = JobStatus.Error;
            setProcessRunning(false);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: QUERY_KEY.SOURCE_FILES(usecase.id, year)
            });
        }
    });
    const handleFileProcess = () => {
        setProcessRunning(true);
        setStatus('Process initiated....');
        processFiles.mutate();
    };
    if (jobEvents.isLoading) return <>Loading...</>;
    return (
        <div>
            <div>
                <b>Status: </b>
                {processFiles.isError || jobEvents.data.jobStatus === JobStatus.Error ? (
                    <span style={{ color: 'red' }}>{status}</span>
                ) : (
                    <span dangerouslySetInnerHTML={{ __html: status }} />
                )}
                <br />
                {jobEvents.data ? (
                    <p>( {noOfFiles} Data Files uploaded since last Data File processing ) </p>
                ) : (
                    <br />
                )}
            </div>
            <br />
            {noOfFiles > 0 && (
                <BaseButton size="small" onClick={handleFileProcess} disabled={processRunning}>
                    Process Files
                    {processRunning && <CircularProgress size={24} color="inherit" />}
                </BaseButton>
            )}
        </div>
    );
}
