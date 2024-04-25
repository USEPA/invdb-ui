import { HttpService } from './HttpService';

export function archiveService() {
    const httpService = new HttpService();
    const getSourceFileSummary = async (layerId: number, reportingYear: number) => {
        return httpService.getJSON('/datafiles/summary', {
            layer: layerId,
            year: reportingYear
        });
    };
    const getSourceFileSummaryDetails = async (layerId: number, reportingYear: number) => {
        return httpService.getJSON('/datafiles/summary/details', {
            layer: layerId,
            year: reportingYear
        });
    };

    return {
        getSourceFileSummary,
        getSourceFileSummaryDetails
    };
}
