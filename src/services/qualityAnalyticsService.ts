import { HttpService } from './HttpService';

export function qualityAnalyticsService() {
    const httpService = new HttpService();
    // const getQcData = async () => {
    //     return httpService.getBLOB('/qualityAnalytics/getQcData');
    // };
    // const queryS3Bucket = async () => {
    //     return httpService.getJSON('/qualityAnalytics/queryS3Bucket', {
    //         query: "select data.name, key, children from qc_data where key = 'co2'"
    //         //cross join unnest(children) as temp_table(c)'
    //     });
    // };
    const getViewerRecords = async () => {
        return httpService.getJSON('/qualityAnalytics/viewer/load');
    };
    const refreshViewer = async () => {
        return httpService.getJSON('/qualityAnalytics/viewer/refresh');
    };
    const getViewerNodes = async (parentId = '', folderName) => {
        return httpService.getJSON('/qualityAnalytics/viewer/nodes', {
            parentId: parentId,
            folderName: folderName
        });
    };
    const getViewerRawData = async (rawDataKey = '', folderName) => {
        return httpService.getJSON('/qualityAnalytics/viewer/rawData', {
            folderName: folderName,
            key: rawDataKey
        });
    };
    const getBaselineOptions = async () => {
        return httpService.getJSON('/qualityAnalytics/getBaselineOptions');
    };
    const getCategories = async (archiveAttachmentId, objectName) => {
        return httpService.getJSON('/qualityAnalytics/getCategories', {
            archiveAttachmentId: archiveAttachmentId,
            objectName: objectName ? objectName : 'current'
        });
    };
    const generateTable = async (qcAnalyticsForm) => {
        return httpService
            .getAxiosInstance()
            .post('/qualityAnalytics/generateTable', qcAnalyticsForm, {
                headers: { 'Content-Type': 'application/json' }
            });
    };
    const listitems = async () => {
        return httpService.getJSON('/qualityAnalytics/listFilesInBucket');
    };
    const verifys3files = async () => {
        return httpService.getJSON('/qualityAnalytics/verifyFiles');
    };
    const downloadExcel = async (folderName) => {
        return httpService.getBLOB('/qualityAnalytics/viewer/downloadExcel', {
            folderName: folderName
        });
    };
    return {
        getViewerRecords,
        getViewerNodes,
        getViewerRawData,
        getBaselineOptions,
        getCategories,
        generateTable,
        listitems,
        verifys3files,
        refreshViewer,
        downloadExcel
    };
}
