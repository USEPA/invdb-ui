import { numberUtil } from '@/utils/numberUtil';

export function getFormattedValue(value: number) {
    let formattedValue;
    if (!value || value == 0) {
        formattedValue = '-';
    } else {
        if (Math.abs(numberUtil().roundToDecimalPlace(value, 2)) < 0.05) {
            formattedValue = '+';
        } else {
            formattedValue = numberUtil().roundToDecimalPlace(value, 1);
        }

        if (formattedValue < 0) {
            formattedValue = '(' + Math.abs(formattedValue) + ')';
        }
    }
    return formattedValue;
}
