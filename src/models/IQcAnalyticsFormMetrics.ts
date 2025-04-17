import { IQcAnalyticsFormBaseline } from './IQcAnalyticsFormBaseline';

export interface IQcAnalyticsFormMetrics {
    baselineYear: number;
    // 2a. Recalculations
    isRecalculations?: boolean;
    recalsToggle?: string;
    comparatorOptions?: { [key: string]: IQcAnalyticsFormBaseline[] };
    comparatorYearLayerKey?: string;
    comparatorObjectId?: number;
    comparatorPkgAttachmentId?: number;
    comparatorObjName?: string;
    parameter?: string;
    threshold?: number;
    recalcYearsSelected?: number[];
    // 2b. Time Series Outlier
    isTimeSeriersOutliers?: boolean;
    tsOulierToggle?: string;
    tsYearsSelected?: number[];
    // 2c. Internal Comparison with Source
    isInternalComparison?: boolean;
}
