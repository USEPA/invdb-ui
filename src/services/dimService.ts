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
    const getExcelReport = async (layerId: number, reportingYear: number) => {
        return httpService.getJSON('/dim/excelReports', {
            layer: layerId,
            year: reportingYear
        });
    };
    const getOnlineReports = async (layerId: number, reportingYear: number) => {
        return httpService.getJSON('/dim/onlineReports', {
            layer: layerId,
            year: reportingYear
        });
    };
    const getOnlineReportDataAge = async (layerId: number, reportingYear: number) => {
        return httpService.getJSON('/dim/onlineReportsDataAge', {
            layer: layerId,
            year: reportingYear
        });
    };
    const getOnlineReportYears = async (reportingYear: number) => {
        return httpService.getJSON('/dim/onlineReportsYears', {
            year: reportingYear
        });
    };
    const getRefreshOnlineReport = async (reportId: number, userId: number) => {
        return httpService.getJSON('/dim/refreshReport', {
            reportId: reportId,
            userId: userId
        });
    };
    const getOnlineReportData = async (reportId: number) => {
        return httpService.getJSON('/dim/onlineReportData', {
            reportId: reportId
        });
    };
    const getReportRows = async (reportId: number) => {
        return httpService.getJSON('/dim/getReportRows', {
            reportId: reportId
        });
    };

    const download = async (dimReportId: number, format: string) => {
        return httpService.getBLOB('/dim/download', {
            dimReportId: dimReportId,
            format: format
        });
    };

    const getOnlineReportStatus = async (reportId: number) => {
        return httpService.getJSON('/dim/getReportStatus', {
            reportId: reportId
        });
    };

    const getOnlineReportById = async (reportId: number) => {
        return httpService.getJSON('/dim/getReportById', {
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
        getReportRows,
        getRefreshOnlineReport,
        getOnlineReportYears,
        getOnlineReportDataAge,
        getOnlineReportData,
        getOnlineReportStatus,
        getOnlineReportById,
        download
    };
}
