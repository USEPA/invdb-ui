import { IQcAnalyticsFormMetrics } from './IQcAnalyticsFormMetrics';

export interface IQcAnalyticsForm {
    // 1. Baseline
    baselineYearLayerKey?: string;
    baselineObjectId?: number;
    baselinePkgAttachmentId?: number;
    baselineObjName?: string;
    // 2. QC Metrics
    metricsForm: IQcAnalyticsFormMetrics;
    // 3. Categories
    categories?: string[];
    filterJson?: boolean;
    // 4. Columns
    columns?: string[];
    ghgOption?: string;
}
