// import { IQcAnyalyticData } from '@/models/IQcAnalyticData';
// import { useQuery } from '@tanstack/react-query';
// import { useEffect, useRef, useState } from 'react';
// import { TreeTable } from 'primereact/treetable';
// import { Column } from 'primereact/column';
// import './styles.scss';
// import { numberUtil } from '@/utils/numberUtil';
// import QcAnalyticViewerRaw from '@/components/qcAnalyticViewer/Raw';
// import { IconButton, MenuItem, Select } from '@mui/material';
// import { MdOutlineVisibility } from 'react-icons/md';
// import { GHG_CATEGORIES } from '@/constants/GhgCategory';
// import { MdAddComment } from 'react-icons/md';
// import { qualityAnalyticsService } from '@/services/qualityAnalyticsService';
// import BaseButton from '@/components/base/Button';

// export default function QcAnalyticViewerOld() {
//     const qcDataRef = useRef<IQcAnyalyticData[]>([]);

//     const [nodes, setNodes] = useState<IQcAnyalyticData[]>([]);
//     const [showDialog, setShowDialog] = useState(false);
//     const [nodeName, setNodeName] = useState('');
//     const [selectedOption, setSelectedOption] = useState('all');
//     const { refetch } = useQuery({
//         queryKey: ['test'],
//         queryFn: () => qualityAnalyticsService().getQcData(),
//         enabled: false
//     });
//     const {isLoading, data} = useQuery({
//         queryKey: ['queryS3'],
//         queryFn: () => qualityAnalyticsService().getQcData('CO2'),
//         enabled: false
//     });
//     useEffect(() => {
//         if (!isLoading && data) {
//             qcDataRef.current = data;
//             setNodes(data);
//         }
//     }, [data, isLoading]);
//     const viewRawData = (node) => {
//         setShowDialog(true);
//         setNodeName(node.data.name);
//     };
//     const nameTemplate = (node) => {
//         if (node.children) {
//             return <span style={{ fontWeight: 'bold' }}>{node.data.name}</span>;
//         } else {
//             return <span>{node.data.name}</span>;
//         }
//     };
//     const numberTemplate = (field) => (node) => {
//         const rawVal = node.data[field];
//         if (rawVal) {
//             return <span title={rawVal}>{numberUtil().roundToDecimalPlace(rawVal, 5)}</span>;
//         } else {
//             return <span>{rawVal}</span>;
//         }
//     };
//     const explanationTemplate = (node) => {
//         return (
//             <IconButton size="small" title="Add Explanation" aria-label="view" aria-haspopup="true">
//                 <MdAddComment />
//             </IconButton>
//         );
//     };
//     const viewTemplate = (node) => {
//         if (node.leaf) {
//             return (
//                 <IconButton
//                     size="small"
//                     title="View"
//                     aria-label="view"
//                     aria-haspopup="true"
//                     onClick={() => viewRawData(node)}
//                 >
//                     <MdOutlineVisibility />
//                 </IconButton>
//             );
//         } else {
//             return <></>;
//         }
//     };
//     const handleChange = (event) => {
//         const opt = event.target.value;
//         setSelectedOption(opt);
//         if (opt === 'all') {
//             setNodes(qcDataRef.current);
//         } else {
//             const record = qcDataRef.current.find((d) => d.key === opt);
//             if (record && record.children) {
//                 setNodes(record.children);
//             } else {
//                 setNodes([]);
//             }
//         }
//     };
//     const fetchDataAndUpdateState = () => {
//         refetch({ throwOnError: true })
//             .then((res) => {
//                 // Create a link and trigger the download
//                 const url = window.URL.createObjectURL(new Blob([res.data]));
//                 const link = document.createElement('a');
//                 link.href = url;
//                 link.setAttribute('download', `abc.json`);
//                 document.body.appendChild(link);
//                 link.click();
//                 document.body.removeChild(link);
//             })
//             .catch((error) => {
//                 console.error('Error fectching data:', error);
//             });
//     };
//     const handleDownload = () => {
//         fetchDataAndUpdateState();
//     };
//     const handleQuery = () => {
//         queryS3
//             .refetch({ throwOnError: true })
//             .then((res) => {
//                 alert('success');
//             })
//             .catch((error) => {
//                 console.error('Error handling query', error);
//             });
//     };
//     const columns = [
//         {
//             field: 'name',
//             header: 'Row Labels',
//             body: nameTemplate,
//             expander: true,
//             style: { width: '20%' }
//         },
//         {
//             field: 'hasRawData',
//             header: '',
//             body: viewTemplate,
//             style: { width: '5%' }
//         },
//         {
//             field: 'recalc_1990',
//             header: 'Recalc 1990',
//             body: numberTemplate('recalc_1990'),
//             style: { width: '9%' }
//         },
//         {
//             field: 'recalc_2005',
//             header: 'Recalc 2005',
//             body: numberTemplate('recalc_2005'),
//             style: { width: '9%' }
//         },
//         {
//             field: 'recalc_2018',
//             header: 'Recalc 2018',
//             body: numberTemplate('recalc_2018'),
//             style: { width: '9%' }
//         },
//         {
//             field: 'recalc_2019',
//             header: 'Recalc 2019',
//             body: numberTemplate('recalc_2019'),
//             style: { width: '9%' }
//         },
//         {
//             field: 'recalc_2020',
//             header: 'Recalc 2020',
//             body: numberTemplate('recalc_2020'),
//             style: { width: '9%' }
//         },
//         {
//             field: 'recalc_2021',
//             header: 'Recalc 2021',
//             body: numberTemplate('recalc_2021'),
//             style: { width: '9%' }
//         },
//         {
//             field: 'outlier_2022',
//             header: 'Outlier 2022',
//             body: numberTemplate('outlier_2022'),
//             style: { width: '9%' }
//         },
//         {
//             field: 'explanation',
//             header: 'Explanation',
//             body: explanationTemplate,
//             style: { width: '12%' }
//         }
//     ];
//     return (
//         <div>
//             <BaseButton onClick={handleDownload}>download</BaseButton>
//             <BaseButton onClick={handleQuery}>query</BaseButton>
//             <label>
//                 <b>Ghg Category: </b>
//             </label>
//             <Select size="small" value={selectedOption} label="Version" onChange={handleChange}>
//                 {GHG_CATEGORIES.map((ghgCat, index) => (
//                     <MenuItem value={ghgCat.value} key={index} aria-label={ghgCat.value}>
//                         {ghgCat.label}
//                     </MenuItem>
//                 ))}
//             </Select>
//             <br />
//             <br />
//             <TreeTable
//                 value={nodes}
//                 selectionMode="single"
//                 tableStyle={{ minWidth: '50rem' }}
//                 emptyMessage="No data available for given selection"
//             >
//                 {columns.map((col) => (
//                     <Column
//                         key={col.field}
//                         field={col.field}
//                         header={col.header}
//                         expander={col.expander}
//                         body={col.body}
//                         style={col.style}
//                     />
//                 ))}
//             </TreeTable>
//             {showDialog && (
//                 <QcAnalyticViewerRaw
//                     open={showDialog}
//                     nodeName={nodeName}
//                     onClose={() => setShowDialog(false)}
//                 />
//             )}
//         </div>
//     );
// }
