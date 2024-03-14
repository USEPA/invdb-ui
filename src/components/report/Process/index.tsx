import { useEffect, useState } from 'react';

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
    const jobName: JobName = JobName.ReportProcess;
    const { data, isLoading, refetch } = useQuery({
        queryKey: QUERY_KEY.JOB_EVENT(jobName, usecase.id, year),
        queryFn: () => jobService().getJobEvent(jobName, usecase.id, year)
    });
    const queryReports = useQuery({
        queryKey: QUERY_KEY.REPORTS(usecase.id, year),
        queryFn: () => reportService().getReports(usecase.id, year)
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
                    status
                )}
                <br />
                {data ? (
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
