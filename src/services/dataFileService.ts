import { SourceFile } from '@/models/SourceFile';
import { HttpService } from './HttpService';

export function dataFileService() {
    const httpService = new HttpService();
    const getSourceFiles = async (layerId: number, reportingYear: number) => {
        return httpService.getJSON('/sourceFiles', {
            layerId: layerId,
            reportingYear: reportingYear
        });
    };

    const createSourceFiles = async (sourceFiles: SourceFile[]) => {
        return httpService.postJSON('/sourceFiles', sourceFiles);
    };
    return {
        getSourceFiles,
        createSourceFiles
    };
}
