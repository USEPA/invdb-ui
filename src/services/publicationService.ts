import { HttpService } from './HttpService';

export function publicationService() {
    const httpService = new HttpService();
    const getVersions = async (layerId: number, reportingYear: number) => {
        return httpService.getJSON('/publication/versions', {
            layer: layerId,
            year: reportingYear
        });
    };

    const createVersion = async (layerId: number, yearId: number, version: string) => {
        const formData = new FormData();
        formData.append('layer', layerId + '');
        formData.append('year', yearId + '');
        formData.append('version', version);
        return httpService.post('/publication/createVersion', formData);
    };

    const getPublicationObjects = async (pubVersionId: number) => {
        return httpService.getJSON('/publication/pubObjects', {
            version: pubVersionId
        });
    };

    const importPublicationObject = async (formData: FormData) => {
        return httpService.post('/publication/import', formData);
    };

    const preparePublicationObject = async (formData: FormData) => {
        return httpService.post('/publication/prepare', formData);
    };

    const getPubObjRawData = async (pubObjectId: number) => {
        return httpService.getJSON('/publication/pubObjRawData', {
            pubObjectId: pubObjectId
        });
    };

    const executeRefine = async (formData: FormData) => {
        return httpService.post('/publication/refine', formData);
    };

    const getPubObjRefinedData = async (pubObjectId: number) => {
        return httpService.getJSON('/publication/pubObjRefinedData', {
            pubObjectId: pubObjectId
        });
    };

    const download = async (pubObjIds: number[], format: string) => {
        return httpService.getBLOB('/publication/download', {
            pubObjIds: pubObjIds,
            format: format
        });
    };

    const getRefinedTables = async (layerId: number, year: number) => {
        return httpService.getJSON('/publication/refinedTables', {
            layer: layerId,
            year: year
        });
    };
    return {
        getVersions,
        createVersion,
        getPublicationObjects,
        importPublicationObject,
        preparePublicationObject,
        getPubObjRawData,
        executeRefine,
        getPubObjRefinedData,
        download,
        getRefinedTables
    };
}
