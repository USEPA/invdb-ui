import { HttpService } from './HttpService';

export function yearUsecaseService() {
    const httpService = new HttpService();
    const getAllUsecases = async () => {
        return httpService.getJSON('/layer');
    };
    const getAllPubYears = async () => {
        return httpService.getJSON('/pubYears');
    };
    return {
        getAllUsecases,
        getAllPubYears
    };
}
