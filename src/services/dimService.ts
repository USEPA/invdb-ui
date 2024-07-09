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
    const getOnlineReports = async () => {
        return httpService.getJSON('/dim/reports');
    };
    const getReportRows = async (reportId: number) => {
        return httpService.getJSON('/dim/reportRows', {
            reportId: reportId
        });
    };
    return {
        getAllUsecases,
        getAllPubYears,
        getSourceNamesByLayer,
        getArchiveEventType,
        getExcelReport,
        getOnlineReports,
        getReportRows
    };
}
