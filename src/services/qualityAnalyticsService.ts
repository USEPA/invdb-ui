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
    const getRecalcYears = async () => {
        return httpService.getJSON('/qualityAnalytics/viewer/recalcYears');
    };
    const getViewerNodes = async (parentId = '', sessionId = '', folderName) => {
        return httpService.getJSON('/qualityAnalytics/viewer/nodes', {
            sessionId: sessionId, //'7b2562e5-0d50-44a4-b481-08b3c4d1f4e2',//
            parentId: parentId,
            folderName: folderName
        });
    };
    const getViewerRawData = async (rawDataKey = '', sessionId = '', loadRawData = false) => {
        return httpService.getJSON('/qualityAnalytics/viewer/rawData', {
            sessionId: sessionId, //'fc160751-7e99-49fb-b4ba-1a3083461789',
            key: rawDataKey,
            loadRawData: loadRawData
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
    return {
        getViewerRecords,
        getRecalcYears,
        getViewerNodes,
        getViewerRawData,
        getBaselineOptions,
        getCategories,
        generateTable,
        listitems,
        verifys3files
    };
}
