export function RenderCellData(row: any, value: any, formattedValue?: any) {
    if (!row.rowGroup || row.rowTitle === row.rowGroup) {
        return (
            <span title={value} style={{ fontSize: '14px' }}>
                <strong>{formattedValue ? formattedValue : value}</strong>
            </span>
        );
    } else if (row.rowSubgroup.length > 0) {
        if (row.rowSubgroup === row.rowTitle) {
            return (
                <span title={value} style={{ fontSize: '13px' }}>
                    <strong>
                        <i>{formattedValue ? formattedValue : value}</i>
                    </strong>
                </span>
            );
        } else {
            return (
                <span title={value} style={{ fontSize: '13px' }}>
                    {formattedValue ? formattedValue : value}
                </span>
            );
        }
    } else {
        return (
            <span title={value} style={{ fontSize: '13px' }}>
                {formattedValue ? formattedValue : value}
            </span>
        );
    }
}
