import { JobName } from '@/constants/JobName';
import { HttpService } from './HttpService';

export function jobService() {
    const httpService = new HttpService();
    const getJobEvent = async (jobName: JobName, layerId: number, reportingYear: number) => {
        return httpService.getJSON('/job/event', {
            job: jobName,
            layer: layerId,
            year: reportingYear
        });
    };
    return {
        getJobEvent
    };
}
