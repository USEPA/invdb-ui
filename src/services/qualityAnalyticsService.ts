import { HttpService } from './HttpService';

export function qualityAnalyticsService() {
    const httpService = new HttpService();
    const getQcData = async () => {
        return httpService.getBLOB('/qualityAnalytics/getQcData');
    };
    return {
        getQcData
    };
}
