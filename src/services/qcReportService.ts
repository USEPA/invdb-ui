import { IExcelReport } from '@/models/IExcelReport';
import { HttpService } from './HttpService';

export function qcReportService() {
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

    const processReports = async (layerId: number, reportingYear: number) => {
        return httpService.post('/reports/process', {
            layer: layerId,
            year: reportingYear
        });
    };

    const createFromExcel = async (layerId: number, year: number, excelReport: IExcelReport) => {
        return httpService.getAxiosInstance().post('/reports/createFromExcel', excelReport, {
            params: {
                layer: layerId,
                year: year
            },
            headers: { 'Content-Type': 'application/json' }
        });
    };

    const deleteReports = async (reportIds: number[]) => {
        return httpService.post('/reports/delete', {
            reportIds: reportIds.join(',')
        });
    };

    return {
        getReports,
        createReports,
        downloadReports,
        getErrorLogs,
        processReports,
        createFromExcel,
        deleteReports
    };
}
