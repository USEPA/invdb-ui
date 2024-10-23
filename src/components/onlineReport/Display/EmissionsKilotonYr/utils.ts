export function getFormattedValue(value: number) {
    let formattedValue;
    if (!value || value == 0) {
        formattedValue = '-';
    } else {
        if (Math.abs(Math.round(value * 100)) <= 5) {
            formattedValue = '+';
        } else {
            formattedValue = Math.round(value * 10) / 10;
        }

        if (formattedValue < 0) {
            formattedValue = '(' + Math.abs(formattedValue) + ')';
        }
    }
    return formattedValue;
}
