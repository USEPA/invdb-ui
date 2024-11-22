import { EXPORT_FORMATS } from '@/constants/ExportFormat';
import MenuItem from '@mui/material/MenuItem';
import Grid from '@mui/material/Grid2';
import Select from '@mui/material/Select';
import { useState } from 'react';
import './styles.scss';
import { constructData, constructHeaders } from './downloadRequest';
import { GridColDef, GridColumnGroupingModel } from '@mui/x-data-grid';
import { IOnlineReportRowRecord } from '@/models/IOnlineReportRowRecord';
import { IOnlineReportDownloadHeaders } from '@/models/IOnlineReportDownloadHeaders';
import { FileDownload } from './FileDownload';
import { IExportFormat } from '@/models/IExportFormat';

export default function OnlineReportDownload({
    recordMapField,
    reportRowRecords,
    headers,
    downloadFileName,
    groupHeaders
}: {
    recordMapField: string;
    reportRowRecords: IOnlineReportRowRecord[];
    headers: GridColDef[];
    downloadFileName: string;
    groupHeaders?: GridColumnGroupingModel;
}) {
    const [selectedOption, setSelectedOption] = useState('json');
    const [exportFormat, setExportFormat] = useState<IExportFormat>(EXPORT_FORMATS[1]);
    // const [downloadDisabled, setDownloadDisabled] = useState(false);
    const headersWithGroups: IOnlineReportDownloadHeaders[] = constructHeaders(
        headers,
        groupHeaders
    );
    const flattenedData = constructData(reportRowRecords, recordMapField);
    // const [h, setH] = useState<IOnlineReportDownloadHeaders[]>();
    // const [data, setData] = useState<{ [key: string]: any }[]>();

    function selectDownloadOption(expFormat: IExportFormat) {
        setSelectedOption(expFormat.type);
        setExportFormat(expFormat);
        // setH(constructHeaders(headers, groupHeaders));
        // setData(constructData(reportRowRecords, recordMapField));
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
                        {EXPORT_FORMATS.map((ef, index) => (
                            <MenuItem
                                value={ef.type}
                                key={index}
                                aria-label={ef.display}
                                onClick={() => selectDownloadOption(ef)}
                            >
                                {ef.display}
                            </MenuItem>
                        ))}
                    </Select>
                </Grid>
                <Grid size={{ xs: 1 }}>
                    <FileDownload
                        headers={headersWithGroups}
                        data={flattenedData}
                        exportFormat={exportFormat}
                        downloadFileName={downloadFileName}
                    />
                </Grid>
            </Grid>
        </>
    );
}
