export interface IOnlineReportEmissionChangeOutput {
    emissionChangeId: number;
    reportRowId: number;
    startYear: number;
    midYear: number;
    endYear: number;
    startToMidAbsolute: number;
    startToMidPercent: number;
    startToEndAbsolute: number;
    startToEndPercent: number;
    midToEndAbsolute: number;
    midToEndPercent: number;
    prevToEndAbsolute: number;
    prevToEndPercent: number;
    startToMidOfTotalPercent: number;
    startToEndOfTotalPercent: number;
    midToEndOfTotalPercent: number;
    prevToEndOfTotalPercent: number;
    startToMidOfGasPercent: number;
    startToEndOfGasPercent: number;
    midToEndOfGasPercent: number;
    prevToEndOfGasPercent: number;
    endYrGasPercent: number;
    endYrAllEmissionsPercent: number;
}
