import { HttpService } from './HttpService';

export function reportService() {
    const httpService = new HttpService();
    const getReports = async (layerId: number, reportingYear: number) => {
        return httpService.getJSON('/reports/load', {
            layer: layerId,
            year: reportingYear
        });
    };

    const createReports = async (formData: FormData) => {
        return httpService.post('/reports/save', formData);
    };

    const downloadReports = async (reportIds: number[]) => {
        return httpService.getBLOB('/reports/download', {
            reportIds: reportIds
        });
    };

    const getErrorLogs = async (reportId: number) => {
        return httpService.getJSON('/reports/loadErrorLogs', {
            reportId: reportId
        });
    };
    return {
        getReports,
        createReports,
        downloadReports,
        getErrorLogs
    };
}
