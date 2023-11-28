import { DateTime } from 'luxon';

export function formatDate(
    date: string,
    formatString = 'yyyy-MM-dd hh:mm:ss a',
    targetZone?: string
): string {
    const luxonDate = DateTime.fromISO(date, { zone: targetZone });
    return luxonDate.toFormat(formatString);
}

export function areDatesEqual(sDate1: string, sDate2: string): boolean {
    const date1 = DateTime.fromISO(sDate1);
    const date2 = DateTime.fromISO(sDate2);
    return date1.equals(date2);
}
