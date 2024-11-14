export interface IQcAnyalyticData {
    key: string;
    data: {
        name: string;
        hasRawData?: boolean;
        recalc_1990?: number;
        recalc_2005?: number;
        recalc_2018?: number;
        recalc_2019?: number;
        recalc_2020?: number;
        recalc_2021?: number;
        recalc_2022?: number;
        outlier_2022?: number;
        explanation?: string;
    };
    children?: IQcAnyalyticData[];
}
