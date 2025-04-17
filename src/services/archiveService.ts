import { IArchivePackageCreate } from '@/models/IArchivePackageCreate';
import { HttpService } from './HttpService';

export function archiveService() {
    const httpService = new HttpService();
    const createArchive = async (
        usecaseId: number,
        year: number,
        archivePackage: IArchivePackageCreate | undefined
    ) => {
        if (!archivePackage) return;
        return httpService.getAxiosInstance().post('/archive/create', archivePackage, {
            params: {
                year: year,
                layer: usecaseId
            },
            headers: { 'Content-Type': 'application/json' }
        });
    };
    const retrieveArchive = async (layerId: number, reportingYear: number) => {
        return httpService.getJSON('/archive/retrieve', {
            layer: layerId,
            year: reportingYear
        });
    };
    const download = async (attachmentId: number) => {
        return httpService.getBLOB('/archive/download', {
            archiveAttachmentId: attachmentId
        });
    };
    const getYearLayerCombos = async () => {
        return httpService.getJSON('/archive/getYearLayerCombos');
    }
    const getQCPrefixObjects = async () => {
        return httpService.getJSON('/archive/getQCPrefixObjects');
    }
    const getYearLayerCombosThatHaveData = async () => {
        return httpService.getJSON('/archive/getYearLayerCombosThatHaveData');
    }

    return {
        createArchive,
        retrieveArchive,
        download,
        getYearLayerCombos,
        getQCPrefixObjects,
        getYearLayerCombosThatHaveData
    };
}
