export function getCompressedYears(rptYear: number): number[] {
    // starting at 1990 to reporting year
    const yearsList: number[] = [];
    const meetsCondition = (year: number): boolean => {
        return (year - 1990) % 15 === 0 || year > rptYear - 7;
    };
    for (let year = 1990; year <= rptYear; year++) {
        if (meetsCondition(year)) {
            yearsList.push(year);
        }
    }
    return yearsList;
}

export function reportingYearUtil() {
    const getCompressedYears = (rptYear: number): number[] => {
        const yearsList: number[] = [];
        for (let year = 1990; year <= rptYear - 2; year++) {
            if (isCompressedYear(year, rptYear)) {
                yearsList.push(year);
            }
        }
        return yearsList;
    };
    const isCompressedYear = (year: number, rptYear: number): boolean => {
        return (year - 1990) % 15 === 0 || year > rptYear - 7;
    };
    // extract year from key Y1990, recalc_1990 etc
    const extractYearFromKey = (text: string): string | null => {
        const yearRegex = /(19|20)\d{2}$/;
        const match = text.match(yearRegex);
        return match ? match[0] : null; // Return the matched year or null if no match
    };
    // check if it is key:value pair for year
    const isYearKey = (input: string): boolean => {
        const yearRegex = /.*(19|20)\d{2}$/;
        return yearRegex.test(input);
    };
    return {
        getCompressedYears,
        isCompressedYear,
        extractYearFromKey,
        isYearKey
    };
}
