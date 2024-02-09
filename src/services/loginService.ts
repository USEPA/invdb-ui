import { ENVVARIABLE } from '@/config';
import { HttpService } from './HttpService';
import { AxiosHeaders } from 'axios';

export function loginService() {
    const httpService = new HttpService(ENVVARIABLE.appAuthMsApiUrl);
    const loginAuth = async (userName: string, password: string) => {
        return httpService.post(
            '/login',
            JSON.stringify({
                username: userName,
                password: password
            }),
            new AxiosHeaders({
                'Content-Type': 'application/json'
            })
        );
    };
    return {
        loginAuth
    };
}
