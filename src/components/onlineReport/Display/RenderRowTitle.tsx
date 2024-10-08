import { GridRenderCellParams } from '@mui/x-data-grid';

export function RenderRowTitle(props: GridRenderCellParams<any, string>) {
    const { value, row } = props;
    if (!row.rowGroup || row.rowTitle === row.rowGroup) {
        return (
            <span title={row.rowTitle} style={{ fontSize: '15px' }}>
                <strong>{value}</strong>
            </span>
        );
    } else {
        if (row.rowSubgroup.length > 0) {
            if (row.rowSubgroup === row.rowTitle) {
                return (
                    <span title={row.rowTitle} style={{ fontSize: '13px' }}>
                        <b>
                            <i>&nbsp;&nbsp;&nbsp;{value}</i>
                        </b>
                    </span>
                );
            } else {
                return (
                    <span title={row.rowTitle} style={{ fontSize: '12px' }}>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{value}
                    </span>
                );
            }
        } else {
            return (
                <span title={row.rowTitle} style={{ fontSize: '13px' }}>
                    &nbsp;&nbsp;&nbsp;{value}
                </span>
            );
        }
    }
}
