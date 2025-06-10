export interface IDimQCReportRowByState {
    key: string;
    data?: {
        [key: string]: any;
    };
    children?: IDimQCReportRowByState[];
}
