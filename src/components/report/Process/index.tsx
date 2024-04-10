import { useEffect, useRef, useState } from 'react';

import BaseButton from '@/components/base/Button';
import { JobName } from '@/constants/JobName';
import { JobStatus } from '@/constants/JobStatus';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IReport } from '@/models/IReport';
import { jobService } from '@/services/jobService';
import { reportService } from '@/services/reportService';
import { getJobStatus } from '@/utils/jobUtil';
import CircularProgress from '@mui/material/CircularProgress';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

export default function ReportProcess() {
    const { usecase, year } = useYearUsecase();
    const queryClient = useQueryClient();
    const [processRunning, setProcessRunning] = useState(false);
    const [status, setStatus] = useState('');
    const [noOfFiles, setNoOfFiles] = useState(0);
    const intervalId = useRef<NodeJS.Timeout>();
    const jobName: JobName = JobName.ReportProcess;
    const { data, isLoading, refetch } = useQuery({
        queryKey: QUERY_KEY.JOB_EVENT(jobName, usecase.id, year),
        queryFn: () => jobService().getJobEvent(jobName, usecase.id, year)
    });
    const queryReports = useQuery({
        queryKey: QUERY_KEY.REPORTS(usecase.id, year),
        queryFn: () => reportService().getReports(usecase.id, year)
    });
    const [jobEventsInitalLoad, setJobEventsInitalLoad] = useState(true);
    useEffect(() => {
        if (data && jobEventsInitalLoad) {
            setStatus(getJobStatus(data));
            setJobEventsInitalLoad(false);
        }
    }, [data, jobEventsInitalLoad]);
    useEffect(() => {
        // Set up an interval to fetch data every 2 sec (2000 milliseconds)
        if (processRunning) {
            intervalId.current = setInterval(() => {
                refetch();
                setStatus(getJobStatus(data));
            }, 2000);
        }

        // Clean up the interval when the component is unmounted or when the condition changes
        return () => clearInterval(intervalId.current);
    }, [data, refetch, processRunning]);
    useEffect(() => {
        const reports = queryReports.data ? (queryReports.data as IReport[]) : [];
        let count = 0;
        reports.forEach((sf) => {
            if (!sf.processedDate) count++;
        });
        setNoOfFiles(count);
    }, [queryReports, queryReports.data]);
    const processFiles = useMutation({
        mutationFn: async () => {
            const resp = await reportService().processReports(usecase.id, year);
            data.jobStatus = JobStatus.Complete;
            setProcessRunning(false);
            return resp;
        },
        onError: (error) => {
            console.log(error);
            data.jobStatus = JobStatus.Error;
            setProcessRunning(false);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: QUERY_KEY.REPORTS(usecase.id, year)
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
                    <span dangerouslySetInnerHTML={{ __html: status }} />
                )}
                <br />
                {!processRunning && data ? (
                    <p>( {noOfFiles} Reports uploaded since last Reports file processing ) </p>
                ) : (
                    <br />
                )}
            </div>
            <br />
            <BaseButton size="small" onClick={handleFileProcess} disabled={processRunning}>
                Process Files
                {processRunning && <CircularProgress size={24} color="inherit" />}
            </BaseButton>
        </div>
    );
}
