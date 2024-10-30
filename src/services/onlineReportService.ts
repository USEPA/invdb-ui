import { HttpService } from './HttpService';

export function onlineReportService() {
    const httpService = new HttpService();

    const getDataAge = async (layerId: number, reportingYear: number) => {
        return httpService.getJSON('/onlineReport/dataAge', {
            layer: layerId,
            year: reportingYear
        });
    };

    const refreshReport = async (reportId: number) => {
        return httpService.getJSON('/onlineReport/refresh', {
            reportId: reportId
        });
    };
    const getData = async (reportId: number) => {
        return httpService.getJSON('/onlineReport/load', {
            reportId: reportId
        });
    };

    const download = async (dimReportId: number, format: string) => {
        return httpService.getBLOB('/onlineReport/download', {
            dimReportId: dimReportId,
            format: format
        });
    };

    const getReportById = async (reportId: number) => {
        return httpService.getJSON('/onlineReport/getReportById', {
            reportId: reportId
        });
    };
    const getReportRowsMetadata = async (reportId: number) => {
        return httpService.getJSON('/onlineReport/getReportRowsMetadata', {
            reportId: reportId
        });
    };

    const getEmissionsMMTYr = async (reportId: number) => {
        return httpService.getJSON('/onlineReport/getEmissionsMMTYr', {
            reportId: reportId
        });
    };

    const getEmissionsChange = async (reportId: number) => {
        return httpService.getJSON('/onlineReport/getEmissionsChange', {
            reportId: reportId
        });
    };

    const getEmissionsKtYr = async (reportId: number) => {
        return httpService.getJSON('/onlineReport/getEmissionsKilotonYr', {
            reportId: reportId
        });
    };

    const getArComparisonData = async (reportId: number, arOption: string) => {
        return httpService.getJSON('/onlineReport/getArComparisonData', {
            reportId: reportId,
            arOption: arOption
        });
    };

    const getGwpComparisonData = async (reportId: number) => {
        return httpService.getJSON('/onlineReport/getGwpComparisonData', {
            reportId: reportId
        });
    };

    return {
        refreshReport,
        getDataAge,
        getData,
        getReportById,
        download,
        getReportRowsMetadata,
        getEmissionsMMTYr,
        getEmissionsChange,
        getEmissionsKtYr,
        getArComparisonData,
        getGwpComparisonData
    };
}
