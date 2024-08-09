import { JobName } from './JobName';

export const QUERY_KEY = {
    SOURCE_NAMES: (usecaseId: number) => ['sourceNames', usecaseId],
    SOURCE_FILES: (usecaseId: number, year: number) => ['sourceFiles', usecaseId, year],
    SOURCE_FILE_ATTACHMENTS: (sourceFileId: number) => ['sourceFileAttachments', sourceFileId],
    REPORTS: (usecaseId: number, year: number) => ['report', usecaseId, year],
    JOB_EVENT: (jobName: JobName, usecaseId: number, year: number) => [jobName, usecaseId, year],
    USER_DETAILS: (username: string) => ['user', username],
    PUB_VERSIONS: (usecaseId: number, year: number) => ['pubVersions', usecaseId, year],
    PUB_OBJECTS: (versionId: number) => ['pubObjects', versionId],
    PUB_OBJECT_RAWDATA: (pubObjId: number) => ['pubObjRawData', pubObjId],
    PUB_OBJECT_REFINEDDATA: (pubObjId: number) => ['pubObjRefinedData', pubObjId],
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
    PUB_OBJECT_REFINEDTABLES: (usecaseId: number, year: number) => [
        'pubObjRefinedTables',
        usecaseId,
        year
    ],
    DIM_ARCHIVE_EVENT_TYPE: () => ['dimArchiveEventType'],
    ARCHIVE_PACKAGES: (usecaseId: number, year: number) => ['archivePackages', usecaseId, year],
    ARCHIVE_ATTACHMENT: (packageId: number) => ['archiveAttachment', packageId],
    DIM_EXCEL_REPORT: (usecaseId: number, year: number) => ['dimExcelReport', usecaseId, year],
    DIM_EMISSIONSQC_LOAD_TARGET: (usecaseId: number, year: number) => [
        'dimEmissionsQcLoadTarget',
        usecaseId,
        year
    ],
    DIM_ONLINE_REPORTS_LIST: (usecaseId: number, year: number) => ['dimReports', usecaseId, year],
    DIM_ONLINE_REPORTS_DATA_AGE: (usecaseId: number, year: number) => ['onlineReportsDataAge', usecaseId, year],

    DIM_ONLINE_REPORT_REFRESH: (reportId: number, userId: number) => ['reportId', reportId, userId],
    DIM_ONLINE_REPORT_DATA: (reportId: number) => ['reportId', reportId],

    DIM_ONLINE_REPORT_YEARS: (year: number) => [],

    DIM_QC_COMP_REPORTS_LIST: (usecaseId: number, year: number) => ['dimReports', usecaseId, year],
    DIM_QC_COMP_REPORTS_DATA_AGE: (usecaseId: number, year: number) => ['onlineReportsDataAge', usecaseId, year],

    DIM_QC_COMP_REPORT_REFRESH: (reportId: number, reportType: number, userId: number) => ['generateQcReport', reportId, reportType, userId],
    DIM_QC_COMP_REPORT_DATA: (reportId: number) => ['reportId', reportId],

    DIM_QC_COMP_REPORT_YEARS: () => []

};
