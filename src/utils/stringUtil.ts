export function stringUtil() {
    const convertToTitleCase = (input: string): string => {
        return input
            .split('_')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
            .join(' ');
    };

    return {
        convertToTitleCase
    };
}
