export interface IQcAnyalyticsData {
    key: string;
    data: {
        [key: string]: [value: any];
    };
    leaf: boolean;
    children?: IQcAnyalyticsData[];
}
