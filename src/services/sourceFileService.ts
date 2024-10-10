import { AxiosHeaders } from 'axios';
import { HttpService } from './HttpService';

export function sourceFileService() {
    const httpService = new HttpService();
    const getSourceFiles = async (layerId: number, reportingYear: number) => {
        return httpService.getJSON('/sourceFiles/load', {
            layer: layerId,
            year: reportingYear
        });
    };

    const createSourceFiles = async (formData: FormData) => {
        return httpService.post(
            '/sourceFiles/save',
            formData,
            new AxiosHeaders({
                'Content-Type': 'multipart/form-data'
            })
        );
    };

    const downloadSourceFiles = async (attachmentIds: number[]) => {
        return httpService.getBLOB('/sourceFiles/download', {
            attachmentIds: attachmentIds
        });
    };

    const getSourceFileHistory = async (sourceFileId: number) => {
        return httpService.getJSON('/sourceFiles/loadHistory', {
            sourceFileId: sourceFileId
        });
    };

    const revertAttachment = async (attachmentId: number) => {
        return httpService.post('/sourceFiles/revert', {
            attachmentId: attachmentId
        });
    };

    const getErrorLogs = async (attachmentId: number) => {
        return httpService.getJSON('/sourceFiles/loadErrorLogs', {
            attachmentId: attachmentId
        });
    };

    const deleteSourceFiles = async (sourceFileIds: number[], layerId: number) => {
        return httpService.post('/sourceFiles/delete', {
            sourceFileIds: sourceFileIds.join(','),
            layerId
        });
    };

    const processSourceFiles = async (layerId: number, reportingYear: number) => {
        return httpService.post('/sourceFiles/process', {
            layer: layerId,
            year: reportingYear
        });
    };

    const getSourceFileSummary = async (layerId: number, reportingYear: number) => {
        return httpService.getJSON('/sourceFiles/summary', {
            layer: layerId,
            year: reportingYear
        });
    };
    const getSourceFileSummaryDetails = async (layerId: number, reportingYear: number) => {
        return httpService.getJSON('/sourceFiles/summary/details', {
            layer: layerId,
            year: reportingYear
        });
    };

    return {
        getSourceFiles,
        createSourceFiles,
        downloadSourceFiles,
        getSourceFileHistory,
        revertAttachment,
        getErrorLogs,
        deleteSourceFiles,
        processSourceFiles,
        getSourceFileSummary,
        getSourceFileSummaryDetails
    };
}
