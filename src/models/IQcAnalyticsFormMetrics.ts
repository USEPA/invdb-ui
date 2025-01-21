import { IQcAnalyticsFormBaseline } from './IQcAnalyticsFormBaseline';

export interface IQcAnalyticsFormMetrics {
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
    // 2b. Time Series Outlier
    isTimeSeriersOutliers?: boolean;
    tsOulierToggle?: string;
    tsYearOptions?: number[];
    tsYearsSelected?: number[];
    // 2c. Internal Comparison with Source
    isInternalComparison?: boolean;
}
