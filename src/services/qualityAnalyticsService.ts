import { HttpService } from './HttpService';

export function qualityAnalyticsService() {
    const httpService = new HttpService();
    const getQcData = async () => {
        return httpService.getBLOB('/qualityAnalytics/getQcData');
    };
    const queryS3Bucket = async () => {
        return httpService.getJSON('/qualityAnalytics/queryS3Bucket', {
            query: "select data.name, key, children from qc_data where key = 'co2'"
            //cross join unnest(children) as temp_table(c)'
        });
    };
    return {
        getQcData,
        queryS3Bucket
    };
}
