import { ENVVARIABLE } from '@/config';
import axios, { AxiosHeaders } from 'axios';

export class HttpService {
    private baseURL: string;
    constructor(baseUrl?: string) {
        this.baseURL = baseUrl ? baseUrl : ENVVARIABLE.invdbMsApiUrl;
    }
    public async getJSON(url: string, params = {}): Promise<any> {
        const response = await axios.get(`${this.baseURL}${url}`, {
            params: params
        });
        return response.data;
    }

    public async post(url: string, body: any, headers?: AxiosHeaders): Promise<any> {
        const response = await axios.post(`${this.baseURL}${url}`, body, {
            headers: headers ? headers : { 'Content-Type': 'application/x-www-form-urlencoded' }
        });
        return response.data;
    }

    public async getBLOB(url: string, params = {}): Promise<any> {
        const response = await axios.get(`${this.baseURL}${url}`, {
            responseType: 'blob',
            params: params,
            paramsSerializer: (params) => {
                return Object.entries(params)
                    .map(
                        ([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
                    )
                    .join('&');
            }
        });
        return response.data;
    }
}
