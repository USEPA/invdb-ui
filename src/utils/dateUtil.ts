import { DateTime } from 'luxon';

export function dateUtil() {
    const formatDate = (date: string, formatString = 'yyyy-MM-dd hh:mm:ss a'): string => {
        const luxonDate = DateTime.fromISO(date, { zone: 'America/New_York' });
        return luxonDate.toFormat(formatString);
    };
    const areDatesEqual = (sDate1: string, sDate2: string): boolean => {
        const date1 = DateTime.fromISO(sDate1);
        const date2 = DateTime.fromISO(sDate2);
        return date1.equals(date2);
    };
    const todayDateFormatted = (formatString = 'yyyy-MM-dd') => {
        return DateTime.now().toFormat(formatString);
    };
    return {
        formatDate,
        areDatesEqual,
        todayDateFormatted
    };
}
