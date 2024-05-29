import { AdminItemType } from '@/constants/AdminItemType';
import { HttpService } from './HttpService';

export function adminService() {
    const httpService = new HttpService();
    const deleteItem = async (itemType: AdminItemType, itemId: number) => {
        return httpService.post(`/admin/delete/${AdminItemType[itemType]}`, {
            id: itemId
        });
    };
    return {
        deleteItem
    };
}
