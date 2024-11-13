export function numberUtil() {
    const roundToDecimalPlace = (num: number, places: number): number => {
        const factor = Math.pow(10, places);
        return Math.round(num * factor) / factor;
    };
    return {
        roundToDecimalPlace
    };
}
