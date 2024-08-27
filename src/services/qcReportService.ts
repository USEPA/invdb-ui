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

    const getQcReports = async (layerId: number, reportingYear: number) => {
        return httpService.getJSON('/qc/qcReports', {
            layer: layerId,
            year: reportingYear
        });
    };
    const getByReportId = async (reportId: number) => {
        return httpService.getJSON('/qc/getQcReportById', {
            reportId: reportId
        });
    };
    const getQcReportDataAge = async (layerId: number, reportingYear: number) => {
        return httpService.getJSON('/qc/qcReportsDataAge', {
            layer: layerId,
            year: reportingYear
        });
    };
    const getQcReportYears = async () => {
        return httpService.getJSON('/qc/qcReportsYears');
    };
    const getRefreshQcReport = async (reportId: number, userId: number) => {
        return httpService.getJSON('/qc/refreshQcReport', {
            reportId: reportId,
            userId: userId
        });
    };
    const getQcReportData = async (reportId: number) => {
        return httpService.getJSON('/qc/qcReportData', {
            reportId: reportId
        });
    };

    const qcDownload = async (dimReportId: number, format: string) => {
        return httpService.getBLOB('/qc/qcdownload', {
            dimReportId: dimReportId,
            format: format
        });
    };

    return {
        getReports,
        createReports,
        downloadReports,
        getErrorLogs,
        processReports,
        createFromExcel,
        deleteReports,
        getQcReports,
        getRefreshQcReport,
        getQcReportYears,
        getQcReportDataAge,
        getQcReportData,
        getByReportId,
        qcDownload
    };
}
