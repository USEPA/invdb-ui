import { JobStatus } from '@/constants/JobStatus';
import { IJobEvent } from '@/models/IJobEvent';
import { dateUtil } from './dateUtil';

export function getJobStatus(jobEvent: IJobEvent | undefined) {
    let status = '';
    if (jobEvent === undefined) status = 'Error loading jobEvent: undefined';
    else {
        if (!jobEvent.jobStatus) {
            status = 'No status available. Job not yet run for this layer and year.';
        } else {
            console.log('jobEvent.jobStatus' + jobEvent.jobStatus);
            switch (jobEvent.jobStatus) {
                case JobStatus.Complete:
                    status = `Files last processed ${dateUtil().formatDate(
                        jobEvent.jobEndTime + '',
                        'yyyy-MM-dd'
                    )}`;
                    break;
                case JobStatus.Inprogress:
                    status = `${jobEvent.eventName} <br> <b>${dateUtil().formatDate(
                        jobEvent.eventDate + ''
                    )} </b> : ${jobEvent.eventDetails}`;
                    break;
                case JobStatus.Error:
                    status = `Error occured processing files. Please check server logs for more details.`;
                    break;
                default:
                    status = `Unknown job status: ${jobEvent.jobStatus}`;
            }
        }
    }
    return status;
}
