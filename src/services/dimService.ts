import { HttpService } from './HttpService';

export function dimService() {
    const httpService = new HttpService();
    const getAllUsecases = async () => {
        return httpService.getJSON('/dim/layers');
    };
    const getAllPubYears = async () => {
        return httpService.getJSON('/dim/pubYears');
    };
    const getSourceNamesByLayer = async (layerId: number) => {
        return httpService.getJSON('/dim/sourceNames?layer=' + layerId);
    };
    const getArchiveEventType = async (layerId: number, reportingYear: number) => {
        return httpService.getJSON('/dim/archiveEventTypes', {
            layer: layerId,
            year: reportingYear
        });
    };
    const getExcelReport = async () => {
        return httpService.getJSON('/dim/excelReports');
    };

    return {
        getAllUsecases,
        getAllPubYears,
        getSourceNamesByLayer,
        getArchiveEventType,
        getExcelReport
    };
}
