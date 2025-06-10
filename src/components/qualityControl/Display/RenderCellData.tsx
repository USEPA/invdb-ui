export function RenderCellData(value: any, row: any, field: string, filterValue: number) {
    //const { value, row, field } = props;
    if (row.emissionsMap) {
        const rawValue = row.emissionsMap[field];
        if (row.rowTitle === row.rowGroup) {
            return '';
        } else {
            if (value < 0) {
                return <span style={{ color: 'red' }}>{value}</span>;
            } else {
                if (filterValue > 0 && Number.parseFloat(value) >= filterValue) {
                    return (
                        <span title={rawValue} style={{ fontSize: '12px', background: 'aqua' }}>
                            <b>{value}</b>
                        </span>
                    );
                } else {
                    return (
                        <span title={rawValue} style={{ fontSize: '12px' }}>
                            {value}
                        </span>
                    );
                }
            }
        }
    } else {
        return <span style={{ fontSize: '15px' }}>{value}</span>;
    }
}
