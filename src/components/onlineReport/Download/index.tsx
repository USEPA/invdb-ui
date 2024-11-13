import { FileDownload } from '@/components/common/FileDownload';
import { ExportFormat } from '@/constants/ExportFormat';
import MenuItem from '@mui/material/MenuItem';
import Grid from '@mui/material/Grid2';
import Select from '@mui/material/Select';
import { useState } from 'react';
import './styles.scss';
import { onlineReportService } from '@/services/onlineReportService';
import { IDimReport } from '@/models/IDimReport';
import { dateUtil } from '@/utils/dateUtil';

export default function OnlineReportDownload({ selectedReport }: { selectedReport: IDimReport }) {
    const queryFunction = (fileIds: number[]) =>
        onlineReportService().download(fileIds?.[0], selectedOption);
    const [selectedOption, setSelectedOption] = useState(ExportFormat.Json);
    const [downloadDisabled, setDownloadDisabled] = useState(false);
    const [title, setTitle] = useState('Download Report File');

    function selectDownloadOption(exportFormat: ExportFormat) {
        setSelectedOption(exportFormat);
        setTitle('Download ' + exportFormat + ' report file.');

        switch (exportFormat) {
            case ExportFormat.Csv:
                setDownloadDisabled(false);
                break;
            case ExportFormat.Excel:
                setDownloadDisabled(false);
                break;
            case ExportFormat.Json:
                setDownloadDisabled(false);
                break;
            // case ExportFormat.Pdf:
            //     setDownloadDisabled(true);
            //     setTitle(exportFormat + ' download hasn\'t been implemented yet.');
            //     break;
            default:
                setDownloadDisabled(true);
                setTitle('Select download type');
        }
    }
    return (
        <>
            <Grid container>
                <Grid size={{ xs: 3 }}>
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
                <Grid size={{ xs: 2, lg: 6 }}>
                    <FileDownload
                        fileIds={selectedReport.reportId != 0 ? [selectedReport.reportId] : []}
                        errorMessage="Please select the report you wish to download."
                        queryKeyName="dimReportDownload"
                        filename={
                            'EmissionsReport_' +
                            selectedReport.reportName +
                            '_' +
                            dateUtil().todayDateFormatted()
                        }
                        queryFunction={queryFunction}
                        disabled={downloadDisabled}
                        title={title}
                    />
                </Grid>
            </Grid>
        </>
    );
}
