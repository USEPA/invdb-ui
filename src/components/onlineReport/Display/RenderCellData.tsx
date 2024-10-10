import { GridRenderCellParams } from '@mui/x-data-grid';

export function RenderCellData(props: GridRenderCellParams<any, string>, tabFieldMap: string) {
    const { value, row, field } = props;
    const rawValue = row[tabFieldMap][field];
    if (!row.rowGroup || row.rowTitle === row.rowGroup) {
        return (
            <span title={rawValue} style={{ fontSize: '14px' }}>
                <strong>{value ? value : rawValue}</strong>
            </span>
        );
    } else if (row.rowSubgroup.length > 0) {
        if (row.rowSubgroup === row.rowTitle) {
            return (
                <span title={rawValue} style={{ fontSize: '13px' }}>
                    <strong>
                        <i>{value ? value : rawValue}</i>
                    </strong>
                </span>
            );
        } else {
            return (
                <span title={rawValue} style={{ fontSize: '13px' }}>
                    {value ? value : rawValue}
                </span>
            );
        }
    } else {
        return (
            <span title={rawValue} style={{ fontSize: '13px' }}>
                {value ? value : rawValue}
            </span>
        );
    }
}
