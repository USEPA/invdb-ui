export function RenderRowTitle(value: string, row: any) {
    if (row.rowTitle === row.rowGroup) {
        return (
            <span title={row.rowTitle} style={{ fontSize: '15px' }}>
                <strong>{value}</strong>
            </span>
        );
    } else {
        return (
            <span title={row.rowTitle} style={{ fontSize: '12px' }}>
                &nbsp;&nbsp;&nbsp;{value}
            </span>
        );
    }
}
