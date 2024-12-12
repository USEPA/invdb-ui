import QcAnalyticViewerRaw from '@/components/qcAnalyticViewer/Raw';
import { IQcAnyalyticData } from '@/models/IQcAnalyticData';
import { qualityAnalyticsService } from '@/services/qualityAnalyticsService';
import { numberUtil } from '@/utils/numberUtil';
import { IconButton } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { Column } from 'primereact/column';
import { TreeTable } from 'primereact/treetable';
import { useEffect, useState } from 'react';
import { MdOutlineVisibility } from 'react-icons/md';
import './styles.scss';

export default function QcAnalyticViewer() {
    const [nodes, setNodes] = useState<IQcAnyalyticData[]>([]);
    const [node, setNode] = useState<IQcAnyalyticData>();
    const [showDialog, setShowDialog] = useState(false);
    const [nodeName, setNodeName] = useState('');
    const [parentKey, setParentKey] = useState('');
    const [sessionId, setSessionId] = useState('');
    const { data, isLoading } = useQuery({
        queryKey: [`${sessionId}-${parentKey}`, parentKey, sessionId],
        queryFn: ({ queryKey }) => qualityAnalyticsService().getQcData(queryKey[1], queryKey[2])
    });
    useEffect(() => {
        if (!isLoading && data && data.dataObject) {
            setSessionId(data.sessionId);
            if (node) {
                // Append the new nodes as children of the node that was expanded
                node.children = data.dataObject;
                // Update the tree to render the changes
                setNodes([...nodes]);
            } else {
                // qcDataRef.current = data;
                setNodes([...data.dataObject]);
            }
        }
    }, [data, isLoading]);
    const viewRawData = (node) => {
        setShowDialog(true);
        setNodeName(node.data.name);
    };
    const nameTemplate = (node) => {
        if (node.leaf) {
            return <span>{node.data.name}</span>;
        } else {
            return <span style={{ fontWeight: 'bold' }}>{node.data.name}</span>;
        }
    };
    const numberTemplate = (field) => (node) => {
        const rawVal = node.data[field];
        if (rawVal) {
            return <span title={rawVal}>{numberUtil().roundToDecimalPlace(rawVal, 5)}</span>;
        } else {
            return <span>{rawVal}</span>;
        }
    };

    const viewTemplate = (node) => {
        if (node.leaf) {
            return (
                <IconButton
                    size="small"
                    title="View"
                    aria-label="view"
                    aria-haspopup="true"
                    onClick={() => viewRawData(node)}
                >
                    <MdOutlineVisibility />
                </IconButton>
            );
        } else {
            return <></>;
        }
    };

    const onNodeExpand = (event) => {
        const eventNode = event.node;
        setNode(eventNode);
        setParentKey(eventNode.key);
    };
    const columns = [
        {
            field: 'name',
            header: 'Row Labels',
            body: nameTemplate,
            expander: true,
            style: { width: '20%' }
        },
        {
            field: 'leaf',
            header: '',
            body: viewTemplate,
            style: { width: '5%' }
        },
        {
            field: 'recalc_1990',
            header: 'Recalc 1990',
            body: numberTemplate('recalc_1990'),
            style: { width: '9%' }
        },
        {
            field: 'recalc_2005',
            header: 'Recalc 2005',
            body: numberTemplate('recalc_2005'),
            style: { width: '9%' }
        },
        {
            field: 'recalc_2018',
            header: 'Recalc 2018',
            body: numberTemplate('recalc_2018'),
            style: { width: '9%' }
        },
        {
            field: 'recalc_2019',
            header: 'Recalc 2019',
            body: numberTemplate('recalc_2019'),
            style: { width: '9%' }
        },
        {
            field: 'recalc_2020',
            header: 'Recalc 2020',
            body: numberTemplate('recalc_2020'),
            style: { width: '9%' }
        },
        {
            field: 'recalc_2021',
            header: 'Recalc 2021',
            body: numberTemplate('recalc_2021'),
            style: { width: '9%' }
        },
        {
            field: 'outlier_2022',
            header: 'Outlier 2022',
            body: numberTemplate('outlier_2022'),
            style: { width: '9%' }
        }
    ];
    return (
        <div>
            <TreeTable
                value={nodes}
                selectionMode="single"
                tableStyle={{ minWidth: '50rem' }}
                emptyMessage="No data available for given selection"
                onExpand={onNodeExpand}
                lazy
                loading={isLoading}
            >
                {columns.map((col) => (
                    <Column
                        key={col.field}
                        field={col.field}
                        header={col.header}
                        expander={col.expander}
                        body={col.body}
                        style={col.style}
                    />
                ))}
            </TreeTable>
            {showDialog && (
                <QcAnalyticViewerRaw
                    open={showDialog}
                    nodeName={nodeName}
                    onClose={() => setShowDialog(false)}
                />
            )}
        </div>
    );
}
