import { HttpService } from './HttpService';

export function onlineReportService() {
    const httpService = new HttpService();

    const getDataAge = async (layerId: number, reportingYear: number) => {
        return httpService.getJSON('/onlineReport/dataAge', {
            layer: layerId,
            year: reportingYear
        });
    };
    const getYears = async (reportingYear: number) => {
        return httpService.getJSON('/onlineReport/years', {
            year: reportingYear
        });
    };
    const refreshReport = async (reportId: number, userId: number) => {
        return httpService.getJSON('/onlineReport/refresh', {
            reportId: reportId,
            userId: userId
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

    const getByReportId = async (reportId: number) => {
        return httpService.getJSON('/onlineReport/getReportById', {
            reportId: reportId
        });
    };

    return {
        refreshReport,
        getYears,
        getDataAge,
        getData,
        getByReportId,
        download
    };
}
