import { ExportFormat } from '@/constants/ExportFormat';
import MenuItem from '@mui/material/MenuItem';
import Grid from '@mui/material/Grid2';
import Select from '@mui/material/Select';
import { useState } from 'react';
import './styles.scss';
import { IDimReport } from '@/models/IDimReport';
import { constructData, constructHeaders } from './downloadRequest';
import { GridColDef, GridColumnGroupingModel } from '@mui/x-data-grid';
import { IOnlineReportRowRecord } from '@/models/IOnlineReportRowRecord';
import { IOnlineReportDownloadHeaders } from '@/models/IOnlineReportDownloadHeaders';
import { FileDownload } from './FileDownload';

export default function OnlineReportDownload({
    recordMapField,
    selectedReport,
    reportRowRecords,
    headers,
    groupHeaders
}: {
    recordMapField: string;
    selectedReport: IDimReport;
    reportRowRecords: IOnlineReportRowRecord[];
    headers: GridColDef[];
    groupHeaders?: GridColumnGroupingModel;
}) {
    const [selectedOption, setSelectedOption] = useState(ExportFormat.Json);
    const [downloadDisabled, setDownloadDisabled] = useState(false);
    const [title, setTitle] = useState('Download Report File');
    const [h, setH] = useState<IOnlineReportDownloadHeaders[]>();
    const [data, setData] = useState<{ [key: string]: any }[]>();

    function selectDownloadOption(exportFormat: ExportFormat) {
        setH(constructHeaders(headers, groupHeaders));
        setData(constructData(reportRowRecords, recordMapField));
        console.log('h: ', h);
        console.log('data: ', data);
    }
    // function selectDownloadOption(exportFormat: ExportFormat) {
    //     setSelectedOption(exportFormat);
    //     setTitle('Download ' + exportFormat + ' report file.');

    //     switch (exportFormat) {
    //         case ExportFormat.Csv:
    //             setDownloadDisabled(false);
    //             break;
    //         case ExportFormat.Excel:
    //             setDownloadDisabled(false);
    //             break;
    //         case ExportFormat.Json:
    //             setDownloadDisabled(false);
    //             break;
    //         // case ExportFormat.Pdf:
    //         //     setDownloadDisabled(true);
    //         //     setTitle(exportFormat + ' download hasn\'t been implemented yet.');
    //         //     break;
    //         default:
    //             setDownloadDisabled(true);
    //             setTitle('Select download type');
    //     }
    // }
    return (
        <>
            <Grid container>
                <Grid size={{ xs: 10 }}></Grid>
                <Grid size={{ xs: 1 }}>
                    <Select size="small" value={selectedOption} label="Version" fullWidth>
                        {Object.entries(ExportFormat).map(([key, value], index) => (
                            <MenuItem
                                value={key}
                                key={index}
                                aria-label={key + ''}
                                onClick={() => selectDownloadOption(ExportFormat[key])}
                            >
                                {value}
                            </MenuItem>
                        ))}
                    </Select>
                </Grid>
                <Grid size={{ xs: 1 }}>
                    <FileDownload headers={h} data={data} />
                </Grid>
            </Grid>
        </>
    );
}
