import { IDimQCReportRow } from '@/models/IDimQCReportRow';
import { IDimQCReportRowByState } from '@/models/IDimQCReportRowByState';

import { useEffect, useState } from 'react';
import { RenderCellData } from '../RenderCellData';
import { RenderRowTitle } from '../RenderRowTitle';
import { reportRowUtil } from '../reportRowUtil';
import ManageColumns from './ManageColumns';
import { TreeTable } from 'primereact/treetable';
import { Column } from 'primereact/column';

export default function StateCrossTabDisplay(props) {
    const data = props.data;
    const headers = props.headers;
    const filterValue = props.filterValue;
    const { setDisplayRows } = reportRowUtil(filterValue);
    const [isLoading, setIsLoading] = useState(true);
    const [nodes, setNodes] = useState<IDimQCReportRowByState[]>([]);
    const flaggedKeys: Set<string> = new Set<string>();
    let displayRowsByState: IDimQCReportRowByState[] = [];
    useEffect(() => {
        displayRowsByState = [];
        data.forEach((state) => {
            const displayRows: IDimQCReportRow[] = [];
            const emissionStatusState = { rowTitle: state.stateCode, rowGroup: state.stateCode };
            state.reportRows.forEach((reportRow) => {
                setDisplayRows(reportRow, displayRows, flaggedKeys);
                // if the year is in in flaggedKeys mark as bad else good
                props.years?.forEach((rptYear) => {
                    if (flaggedKeys.has(rptYear.year + '')) {
                        emissionStatusState[rptYear.year] = 'bad';
                    } else {
                        emissionStatusState[rptYear.year] = 'good';
                    }
                });
            });
            displayRowsByState.push({
                key: state.stateCode,
                data: emissionStatusState,
                children: displayRows.map((r) => ({
                    key: r.rowTitle,
                    data: { ...r }
                }))
            });
            flaggedKeys.clear(); // Reset flaggedKeys for the next state
        });
        setNodes(displayRowsByState);
        setIsLoading(false);
    }, [data, props.filterValue]);

    const renderColumnHeaderWithMenu = (headerName) => (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 'bold' }}>{headerName}</span>
            <ManageColumns
                headers={headers}
                visibleCols={visibleCols}
                setVisibleCols={setVisibleCols}
            />
        </div>
    );
    // add attributes for the TreeTable component
    const columns = headers?.map((h) => {
        if (h.field === 'rowTitle')
            return {
                ...h,
                expander: true,
                header: () => renderColumnHeaderWithMenu(h.headerName),
                body: (node) => RenderRowTitle(node.data[h.field], node.data),
                style: { width: '401px' }
            };
        else
            return {
                ...h,
                header: h.headerName,
                body: (node) =>
                    RenderCellData(node.data[h.field], node.data, h.field, props.filterValue),
                style: { width: '120px' }
            };
    });
    const [visibleCols, setVisibleCols] = useState<string[]>(headers.map((h) => h.field));

    return (
        <div>
            <h4>Report Title: {props.reportTitle}</h4>
            <TreeTable
                value={nodes}
                scrollable
                scrollHeight="700px"
                tableStyle={{ minWidth: '50rem' }}
                emptyMessage="No data available"
                loading={isLoading}
            >
                {columns.map((col) =>
                    visibleCols.includes(col.field) ? (
                        <Column
                            key={col.field}
                            field={col.field}
                            header={col.header}
                            expander={col.expander}
                            body={col.body}
                            filter={col.filter}
                            filterPlaceholder={col.filterPlaceholder}
                            style={col.style}
                        />
                    ) : null
                )}
            </TreeTable>
            {data.length > 0 && (
                <div
                    style={{
                        padding: '10px'
                    }}
                ></div>
            )}
        </div>
    );
}
