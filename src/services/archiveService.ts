import { IArchiveCreateObject } from '@/models/IArchiveCreateObject';
import { HttpService } from './HttpService';

export function archiveService() {
    const httpService = new HttpService();
    const createArchive = async (
        usecaseId: number,
        year: number,
        objects: IArchiveCreateObject[]
    ) => {
        return httpService.getAxiosInstance().post('/archive/create', objects, {
            params: {
                year: year,
                layer: usecaseId
            },
            headers: { 'Content-Type': 'application/json' }
        });
    };
    const download = async (ids: number[]) => {
        return httpService.getBLOB('/archive/download', {
            archiveId: ids[0]
        });
    };
    return {
        createArchive,
        download
    };
}
