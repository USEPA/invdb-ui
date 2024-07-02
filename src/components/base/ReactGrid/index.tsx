import { ReactGrid, Column, Row } from '@silevis/reactgrid';
import '@silevis/reactgrid/styles.css';

export default function BaseReactGrid({ rows, columns }: { rows: Row[]; columns: Column[] }) {
    return <ReactGrid rows={rows} columns={columns} stickyLeftColumns={1} stickyTopRows={1}/>;
}
