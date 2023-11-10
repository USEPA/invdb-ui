import { ENVVARIABLE } from '@/config';
import axios, { AxiosHeaders } from 'axios';

export class HttpService {
    baseURL = ENVVARIABLE.invdbMsApiUrl;
    public async getJSON(url: string, params = {}): Promise<any> {
        const response = await axios.get(`${this.baseURL}${url}`, {
            params: params
        });
        return response.data;
    }

    public async postJSON(url: string, body: any, headers: AxiosHeaders): Promise<any> {
        const response = await axios.post(`${this.baseURL}${url}`, body, {
            headers: headers ? headers : { 'Content-Type': 'application/json' }
        });
        return response.data;
    }
}
