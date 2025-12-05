import { ENVVARIABLE } from '@/config';
import { LocalStorage } from '@/models/LocalStorage';
import axios, { AxiosHeaders, AxiosInstance } from 'axios';

export class HttpService {
    private axiosInstance: AxiosInstance;
    constructor(withCredentials = true, baseUrl?: string) {
        this.axiosInstance = axios.create({
            baseURL: baseUrl ? baseUrl : ENVVARIABLE.invdbMsApiUrl,
            params: {
                user: LocalStorage.loadUser()?.userId
            },
            withCredentials: withCredentials,
            headers: withCredentials
                ? {
                      Authorization: 'Bearer ' + LocalStorage.loadToken()?.access_token
                  }
                : {}
        });
    }
    public getAxiosInstance() {
        return this.axiosInstance;
    }
    public async getJSON(url: string, params = {}): Promise<any> {
        const response = await this.axiosInstance.get(url, {
            params: params
        });
        return response.data;
    }

    public async post(url: string, body: any, headers?: AxiosHeaders): Promise<any> {
        const response = await this.axiosInstance.post(url, body, {
            headers: headers ? headers : { 'Content-Type': 'application/x-www-form-urlencoded' }
        });
        return response.data;
    }

    public async getBLOB(url: string, params = {}): Promise<any> {
        try {
            const response = await this.axiosInstance.get(url, {
                responseType: 'blob',
                params: params,
                paramsSerializer: (params) => {
                    return Object.entries(params)
                        .map(
                            ([key, value]) =>
                                `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
                        )
                        .join('&');
                }
            });
            return response.data;
        } catch (error: any) {
            if (error.response && error.response.data) {
                const text = await error.response.data.text();
                const json = JSON.parse(text);
                throw json;
            }
            throw error;
        }
    }
}
