import { ENVVARIABLE } from '@/config';
import axios from 'axios';

export class HttpService {
    baseURL = ENVVARIABLE.invdbMsApiUrl;
    public async getJSON(url: string, params = {}): Promise<any> {
        const response = await axios.get(`${this.baseURL}${url}`, {
            params: params
        });
        return response.data;
    }

    public async postJSON(url: string, body: any): Promise<any> {
        const response = await axios.post(url, body, {
            headers: { 'Content-Type': 'application/json' }
        });
        return response.data;
    }
}
