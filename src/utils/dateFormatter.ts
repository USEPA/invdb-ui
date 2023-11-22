import { DateTime } from 'luxon';

export function formatDate(
    date: string,
    formatString = 'yyyy-MM-dd hh:mm:ss a',
    targetZone?: string
): string {
    const luxonDate = DateTime.fromISO(date, { zone: targetZone });
    return luxonDate.toFormat(formatString);
}
