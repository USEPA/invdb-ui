export interface IApiErrorResponse {
    status: number;
    error: string;
    message: string;
    path: string;
    timestamp: Date;
}
