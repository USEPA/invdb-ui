import { HttpService } from './HttpService';
import { AxiosHeaders } from 'axios';

export function dataFileService() {
    const httpService = new HttpService();
    const getSourceFiles = async (layerId: number, reportingYear: number) => {
        return httpService.getJSON('/sourceFiles/load', {
            layerId: layerId,
            reportingYear: reportingYear
        });
    };

    const createSourceFiles = async (formData: FormData) => {
        return httpService.postJSON(
            '/sourceFiles/save',
            formData,
            new AxiosHeaders({
                'Content-Type': 'multipart/form-data'
            })
        );
    };
    return {
        getSourceFiles,
        createSourceFiles
    };
}
