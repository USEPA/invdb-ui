export function stringUtil() {
    const convertToTitleCase = (input: string): string => {
        return input
            .split('_')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
            .join(' ');
    };
    const endsWithYear = (input: string): boolean => {
        const yearRegex = /.*(19|20)\d{2}$/;
        return yearRegex.test(input);
    };
    const extractYear = (text: string): string | null => {
        const yearRegex = /(19|20)\d{2}$/;
        const match = text.match(yearRegex);
        return match ? match[0] : null; // Return the matched year or null if no match
    };
    return {
        convertToTitleCase,
        endsWithYear,
        extractYear
    };
}
