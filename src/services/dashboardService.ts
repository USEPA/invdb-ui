import { HttpService } from './HttpService';

export function dashboardService() {
    const httpService = new HttpService();
    const getOverview = async (pubYearId: number, layerId: number) => {
        return httpService.getJSON('/dashboard/overview', {
            layerId: layerId,
            pubYearId: pubYearId
        });
    };
    return {
        getOverview
    };
}
