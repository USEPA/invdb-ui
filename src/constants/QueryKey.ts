export const QUERY_KEY = {
    SOURCE_NAMES: (usecaseId: number) => ['sourceNames', usecaseId],
    SOURCE_FILES: (usecaseId: number, year: number) => ['sourceFiles', usecaseId, year],
    REPORTS: (usecaseId: number, year: number) => ['report', usecaseId, year]
};
