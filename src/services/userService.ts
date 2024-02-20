import { HttpService } from './HttpService';

export function userService() {
    const httpService = new HttpService(false);
    const getUser = async (username: string) => {
        return httpService.getJSON('/user/load', {
            username: username
        });
    };

    return {
        getUser
    };
}
