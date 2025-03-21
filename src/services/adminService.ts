import { AdminItemType } from '@/constants/AdminItemType';
import { HttpService } from './HttpService';

export function adminService() {
    const httpService = new HttpService();
    const deleteItem = async (itemType: AdminItemType, itemId: number) => {
        return httpService.post(`/admin/delete/${AdminItemType[itemType]}`, {
            id: itemId
        });
    };
    const modifyExcelReport = async (formData: FormData) => {
        return httpService.post('/admin/modifyExcelReport', formData);
    };
    const getEmissionsQcLoadTarget = async (layerId: number, year: number) => {
        return httpService.getJSON('/admin/emissionsQcLoadTarget', {
            layer: layerId,
            year: year
        });
    };
    const updateQueryEmissionsQcLoadTarget = async (
        emissionsQcLoadTargetId: number,
        reportRowId: number
    ) => {
        return httpService.post('/admin/updateQueryEmissionsQcLoadTarget', {
            emissionsQcLoadTargetId: emissionsQcLoadTargetId,
            reportRowId: reportRowId
        });
    };
    const getS3FilesForQcAnalytics = async (
        folderName: string,
        recalcJobStatus: string,
        outlierJobStatus: string
    ) => {
        return httpService.getBLOB('/admin/s3FilesForQcAnalytics', {
            folderName: folderName,
            recalcJobStatus: recalcJobStatus,
            outlierJobStatus: outlierJobStatus
        });
    };

    const invokeTargetYearInit = async (targetYear: number, sourceYear: number) => {
        return httpService.post('/admin/invokeTargetYearInitialization', {
            targetYear: targetYear,
            sourceYear: sourceYear
        });
    };

    const queryTable = async (tablename: string) => {
        return httpService.getJSON('/admin/queryTable', {
            tablename: tablename
        });
    };

    const updateTable = async (tablename: string, record: any, action: string) => {
        return httpService.getAxiosInstance().post('/admin/updateTable', record, {
            params: {
                tablename: tablename,
                action: action
            },
            headers: { 'Content-Type': 'application/json' }
        });
    };
    return {
        deleteItem,
        modifyExcelReport,
        getEmissionsQcLoadTarget,
        updateQueryEmissionsQcLoadTarget,
        getS3FilesForQcAnalytics,
        invokeTargetYearInit,
        queryTable,
        updateTable
    };
}
