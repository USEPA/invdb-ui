import { HttpService } from './HttpService';
import { AxiosHeaders } from 'axios';

export function dataFileService() {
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
    return {
        getSourceFiles,
        createSourceFiles,
        downloadSourceFiles,
        getSourceFileHistory
    };
}
