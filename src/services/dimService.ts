import { HttpService } from './HttpService';

export function dimService() {
    const httpService = new HttpService();
    const getAllUsecases = async () => {
        return httpService.getJSON('/dim/layers');
    };
    const getAllPubYears = async () => {
        return httpService.getJSON('/dim/pubYears');
    };
    const getSourceNamesByLayer = async (layerId: number, year: number) => {
        return httpService.getJSON('/dim/sourceNames', {
            layer: layerId,
            year: year
        });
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
    const getReports = async (layerId: number, reportingYear: number) => {
        return httpService.getJSON('/dim/reports', {
            layer: layerId,
            year: reportingYear
        });
    };

    const getReportsWithTabDets = async (layerId: number, reportingYear: number) => {
        return httpService.getJSON('/dim/reportsWithTabDets', {
            layer: layerId,
            year: reportingYear
        });
    };

    const getReportRows = async (reportId: number) => {
        return httpService.getJSON('/dim/reportRows', {
            reportId: reportId
        });
    };

    const getTimeSeries = async (reportingYear: number) => {
        return httpService.getJSON('/dim/timeSeries', {
            year: reportingYear
        });
    };

    const checkTemplate3DimSourceNameExists = async (
        layerId: number,
        year: number,
        sector: string,
        subsector: string,
        category: string,
        subcategory1: string
    ) => {
        return httpService.getJSON('/dim/checkTemplate3SourceName', {
            layerId,
            year,
            sector,
            subsector,
            category,
            subcategory1
        });
    };

    const checkDimSourceNameExists = async (
        layerId: number,
        year: number,
        category: string,
        subcategory1: string
    ) => {
        const strUrl =  `/dim/checkTemplate3SourceName/${layerId}/${year}/${category}/${subcategory1}`
        return httpService.getJSON(strUrl)
    };

    return {
        getAllUsecases,
        getAllPubYears,
        getSourceNamesByLayer,
        getArchiveEventType,
        getExcelReport,
        getReports,
        getReportRows,
        getTimeSeries,
        checkTemplate3DimSourceNameExists,
        checkDimSourceNameExists,
        getReportsWithTabDets
    };
}
