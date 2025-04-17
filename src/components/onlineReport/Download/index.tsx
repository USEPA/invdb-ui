import { EXPORT_FORMATS } from '@/constants/ExportFormatDetails';
import { IExportFormat } from '@/models/IExportFormat';
import { IOnlineReportDownloadHeaders } from '@/models/IOnlineReportDownloadHeaders';
import Grid from '@mui/material/Grid2';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import { GridColDef, GridColumnGroupingModel } from '@mui/x-data-grid';
import { useState } from 'react';
import { constructHeaders } from './downloadRequest';
import { FileDownload } from './FileDownload';
import './styles.scss';

export default function OnlineReportDownload({
    data,
    headers,
    downloadFileName,
    groupHeaders
}: {
    data: { [key: string]: any }[];
    headers: GridColDef[];
    downloadFileName: string;
    groupHeaders?: GridColumnGroupingModel;
}) {
    const [selectedOption, setSelectedOption] = useState('json');
    const [exportFormat, setExportFormat] = useState<IExportFormat>(EXPORT_FORMATS[1]);
    const headersWithGroups: IOnlineReportDownloadHeaders[] = constructHeaders(
        headers,
        groupHeaders
    );
    //const flattenedData = constructData(reportRowRecords, recordMapField);
    function selectDownloadOption(expFormat: IExportFormat) {
        setSelectedOption(expFormat.type);
        setExportFormat(expFormat);
    }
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
                        data={data}
                        exportFormat={exportFormat}
                        downloadFileName={downloadFileName}
                    />
                </Grid>
            </Grid>
        </>
    );
}
