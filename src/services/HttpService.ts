import { ENVVARIABLE } from '@/config';
import axios from 'axios';

export class HttpService {
    baseURL = ENVVARIABLE.invdbMsApiUrl;
    public async getJSON(url: string): Promise<any> {
        return await axios.get(`${this.baseURL}${url}`);
    }
}
