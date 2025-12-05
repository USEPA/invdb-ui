import { JobName } from './JobName';

export const QUERY_KEY = {
    REPORTS: (usecaseId: number, year: number) => ['report', usecaseId, year],
    JOB_EVENT: (jobName: JobName, usecaseId: number, year: number) => [jobName, usecaseId, year],
    USER_DETAILS: (username: string) => ['user', username],

    // PUB
    PUB_VERSIONS: (usecaseId: number, year: number) => ['pubVersions', usecaseId, year],
    PUB_OBJECTS: (versionId: number) => ['pubObjects', versionId],
    PUB_OBJECT_RAWDATA: (pubObjId: number) => ['pubObjRawData', pubObjId],
    PUB_OBJECT_REFINEDDATA: (pubObjId: number) => ['pubObjRefinedData', pubObjId],
    PUB_OBJECT_REFINEDTABLES: (usecaseId: number, year: number) => [
        'pubObjRefinedTables',
        usecaseId,
        year
    ],

    // Archive
    DIM_ARCHIVE_EVENT_TYPE: () => ['dimArchiveEventType'],
    ARCHIVE_PACKAGES: (usecaseId: number, year: number) => ['archivePackages', usecaseId, year],
    ARCHIVE_ATTACHMENT: (packageId: number) => ['archiveAttachment', packageId],

    // SourceFiles
    SOURCE_NAMES: (usecaseId: number) => ['sourceNames', usecaseId],
    SOURCE_FILES: (usecaseId: number, year: number) => ['sourceFiles', usecaseId, year],
    SOURCE_FILE_ATTACHMENTS: (sourceFileId: number) => ['sourceFileAttachments', sourceFileId],
    SOURCE_FILE_SUMMARY: (usecaseId: number, year: number) => [
        'sourceFileSummary',
        usecaseId,
        year
    ],
    SOURCE_FILE_SUMMARY_DETAILS: (usecaseId: number, year: number) => [
        'sourceFileSummaryDetails',
        usecaseId,
        year
    ],

    // Excel Reports
    DIM_EXCEL_REPORT: (usecaseId: number, year: number) => ['dimExcelReport', usecaseId, year],

    // Online Reports
    DIM_REPORT_ROWS: (reportId: number) => ['reportId', reportId],
    DIM_REPORT_BY_ID: (reportId: number) => ['dimReport', reportId],
    DIM_REPORTS: (usecaseId: number, year: number) => ['dimReports', usecaseId, year],
    ONLINE_REPORTS_DATA_AGE: (usecaseId: number, year: number) => [
        'onlineReportsDataAge',
        usecaseId,
        year
    ],
    ONLINE_REPORT_DATA: (reportId: number) => ['onlineReportData', reportId],
    ONLINE_REPORT_EMISSIONSMMTYR: (reportId: number) => ['onlineReportEmissionsMMTYr', reportId],
    ONLINE_REPORT_EMISSIONSCHNG: (reportId: number) => ['onlineReportEmissionsChng', reportId],
    ONLINE_REPORT_EMISSIONSKTYR: (reportId: number) => ['onlineReportEmissionsKtYr', reportId],
    ONLINE_REPORT_YEARS: (year: number) => ['onlineReportYears', year],
    ONLINE_REPORT_BY_ID: (reportId: number) => ['onlineReport', reportId],
    ONLINE_REPORT_AR_COMPARISION: (reportId: number, arSelect: string) => [
        'onlineReportArComparision',
        reportId,
        arSelect
    ],
    ONLINE_REPORT_GWP_COMPARISION: (reportId: number) => ['onlineReportGwpComparision', reportId],
    // QC
    DIM_EMISSIONSQC_LOAD_TARGET: (usecaseId: number, year: number) => [
        'dimEmissionsQcLoadTarget',
        usecaseId,
        year
    ],
    QC_COMP_REPORT_LIST: (usecaseId: number, year: number) => ['qcReports', usecaseId, year],
    QC_COMP_REPORT_REFRESH: (reportId: number, reportType: number, userId: number) => [
        'generateQcReport',
        reportId,
        reportType,
        userId
    ],
    QC_COMP_REPORT_DATA: (reportId: number) => ['qcCompReportId', reportId],
    // QC Analytics
    QC_ANALYTICS_BASELINE: () => ['qcAnalyticsBaseline'],
    QC_ANALYTICS_CATEGORY: () => ['qcAnalyticsCategory'],
    DASHBOARD_COMPONENTS: (pubyearId: number, usecaseId: number) => [
        'dasboardComponents',
        pubyearId,
        usecaseId
    ],
    // Dim Tables
    DIM_SECTOR: () => ['dimSector'],
    DIM_SUBSECTOR: () => ['dimSubsector'],
    DIM_CATEGORY: () => ['dimCategory'],
    DIM_FUEL_TYPE: () => ['dimFuelType'],
    DIM_GHG_CATEGORY: () => ['dimGhgCategory'],
    DIM_GHG: () => ['dimGhg'],
    DIM_SOURCE_NAME:() => ['DimSourceName'],
    // user
    USERS: () => ['users']
};
