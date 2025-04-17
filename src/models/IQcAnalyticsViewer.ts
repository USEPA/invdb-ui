export interface IQcAnalyticsViewer {
    viewerId: number;
    folderName: string;
    createdDate: Date;
    createdBy: string;
    baselineYrLayer: string;
    baselineObject: string;
    descAnalysis: string;
    recalcJobStatus: string;
    recalcYears: string[];
    outlierJobStatus: string;
    specifications: string;
}
