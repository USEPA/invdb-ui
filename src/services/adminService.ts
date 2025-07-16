import { AdminItemType } from '@/constants/AdminItemType';
import { HttpService } from './HttpService';
import { IUser } from '@/models/IUser';
import { AxiosHeaders } from 'axios';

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

    const restartPythonService = async () => {
        return httpService.post('/admin/invokePythonContainerRestart',{});
    };

    const queryTable = async (tablename: string) => {
        return httpService.getJSON('/admin/queryTable', {
            tablename: tablename
        });
    };

    const filterDimSourceTable = async (dimLayer: number, dimYearId: number) => {
        return httpService.getJSON(`/admin/filterDimSourceTable/${dimLayer}/${dimYearId}`);      
    };

    const updateTable = async (tablename: string, record: any, action: string, oldRecord: any) => {
        return httpService.getAxiosInstance().post(
            '/admin/updateTable',
            {
                record: record,
                oldRecord: oldRecord
            },
            {
                params: {
                    tablename: tablename,
                    action: action
                },
                headers: { 'Content-Type': 'application/json' }
            }
        );
    };

    const getDimSourceNameMaxId = async () => {
        return httpService.getJSON('/admin/dimSourceName/getMaxId');
    };

    const getUsers = async () => {
        return httpService.getJSON('/admin/user/loadAll');
    };
    const updateUser = async (user: IUser, action: string) => {
        return httpService.getAxiosInstance().post('/admin/user/updateProfile', user, {
            headers: { 'Content-Type': 'application/json' }
        });
    };
    const registerUser = async (user: IUser) => {
        return httpService.getAxiosInstance().post('/admin/user/register', user, {
            headers: { 'Content-Type': 'application/json' }
        });
    };
    const changePassword = async (userName: string, password: string) => {
        return httpService.post(
            '/admin/user/changePassword',
            JSON.stringify({
                username: userName,
                password: password
            }),
            new AxiosHeaders({
                'Content-Type': 'application/json'
            })
        );
    };
    const updateUserStatus = async (username: string, deactivate: boolean) => {
        return httpService.post('/admin/user/status', {
            username: username,
            deactivate: deactivate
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
        updateTable,
        getUsers,
        updateUser,
        changePassword,
        updateUserStatus,
        registerUser,
        restartPythonService,
        filterDimSourceTable,
        getDimSourceNameMaxId
    };
}
