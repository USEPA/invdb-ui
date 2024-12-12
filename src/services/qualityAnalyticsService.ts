import { HttpService } from './HttpService';

export function qualityAnalyticsService() {
    const httpService = new HttpService();
    // const getQcData = async () => {
    //     return httpService.getBLOB('/qualityAnalytics/getQcData');
    // };
    const queryS3Bucket = async () => {
        return httpService.getJSON('/qualityAnalytics/queryS3Bucket', {
            query: "select data.name, key, children from qc_data where key = 'co2'"
            //cross join unnest(children) as temp_table(c)'
        });
    };
    const getQcData = async (parentId = '', sessionId = '') => {
        return httpService.getJSON('/qualityAnalytics/nodes', {
            sessionId: sessionId, //'fc160751-7e99-49fb-b4ba-1a3083461789',
            parentId: parentId
        });
    };
    return {
        getQcData,
        queryS3Bucket
    };
}
