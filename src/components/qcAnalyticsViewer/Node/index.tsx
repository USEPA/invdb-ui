import QcAnalyticsViewerRaw from '@/components/qcAnalyticsViewer/Raw';
import { IQcAnyalyticsData } from '@/models/IQcAnalyticsData';
import { qualityAnalyticsService } from '@/services/qualityAnalyticsService';
import { numberUtil } from '@/utils/numberUtil';
import { IconButton } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { Column } from 'primereact/column';
import { TreeTable } from 'primereact/treetable';
import { useEffect, useState } from 'react';
import { MdOutlineVisibility } from 'react-icons/md';
import './styles.scss';

interface ColumnDef {
    field: string;
    header: string;
    body: (node: any) => JSX.Element;
    style: { width: string };
    expander?: boolean;
}

export default function QcAnalyticsViewerNode({
    recalcYears,
    folderName
}: {
    recalcYears: string[];
    folderName: string;
}) {
    const [nodes, setNodes] = useState<IQcAnyalyticsData[]>([]);
    const [node, setNode] = useState<IQcAnyalyticsData>();
    const [showDialog, setShowDialog] = useState(false);
    const [rawDataKey, setRawDataKey] = useState('');
    const [parentKey, setParentKey] = useState('');
    const [sessionId, setSessionId] = useState('');
    const [index, setIndex] = useState(0);
    const [columns, setColumns] = useState<ColumnDef[]>([]);
    const { data, isLoading } = useQuery({
        queryKey: [`${sessionId}-${parentKey}`, parentKey, sessionId],
        queryFn: ({ queryKey }) =>
            qualityAnalyticsService().getViewerNodes(queryKey[1], queryKey[2], folderName)
    });
    useEffect(() => {
        const newYearHeaders = recalcYears.map((year) => {
            return {
                field: `recalc_${year}`,
                header: `Recalc ${year}`,
                body: numberTemplate(`recalc_${year}`),
                style: { width: '9%' }
            };
        });
        setColumns([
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
            ...newYearHeaders
        ]);
    }, [recalcYears]);
    useEffect(() => {
        if (!isLoading && data && data.dataObject) {
            setSessionId(data.sessionId);
            if (node) {
                // Append the new nodes as children of the node that was expanded
                node.children = data.dataObject;
                // Update the tree to render the changes
                setNodes([...nodes]);
            } else {
                setNodes([...data.dataObject]);
            }
        }
    }, [data, isLoading]);
    const viewRawData = (node) => {
        setIndex((currentIndex) => currentIndex + 1);
        setShowDialog(true);
        setRawDataKey(node.key);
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
    return (
        <div>
            <TreeTable
                value={nodes}
                selectionMode="single"
                tableStyle={{ minWidth: '50rem' }}
                emptyMessage="No data available"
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
                <QcAnalyticsViewerRaw
                    loadRawData={index === 1 ? true : false}
                    sessionId={sessionId}
                    open={showDialog}
                    rawDataKey={rawDataKey}
                    onClose={() => setShowDialog(false)}
                />
            )}
        </div>
    );
}
