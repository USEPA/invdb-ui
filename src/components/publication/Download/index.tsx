import { FileDownload } from '@/components/common/FileDownload';
import { ExportFormat } from '@/constants/ExportFormat';
import { publicationService } from '@/services/publicationService';
import { MenuItem } from '@mui/material';
import Grid from '@mui/material/Grid2';
import Select from '@mui/material/Select';
import { useState } from 'react';
import './styles.scss';

export default function PublicationDownload({ ids }: { ids: number[] }) {
    const queryFunction = (fileIds: number[]) =>
        publicationService().download(fileIds, selectedOption);
    const [selectedOption, setSelectedOption] = useState(ExportFormat.Excel);
    const [downloadDisabled, setDownloadDisabled] = useState(false);
    const [title, setTitle] = useState('Download Report');

    function selectDownloadOption(exportFormat: ExportFormat) {
        setSelectedOption(exportFormat);
        setTitle('Download ' + exportFormat + ' Report');

        switch (exportFormat) {
            case ExportFormat.Csv:
                setDownloadDisabled(true);
                setTitle(exportFormat + " download hasn't been implemented yet.");
                break;
            case ExportFormat.Excel:
                setDownloadDisabled(false);
                setTitle('Download ' + exportFormat + ' Report');
                break;
            case ExportFormat.Json:
                setDownloadDisabled(false);
                setTitle('Download ' + exportFormat + ' Report');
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
                <Grid size={{ xs: 10, lg: 10 }}></Grid>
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
                    <FileDownload
                        fileIds={ids}
                        queryKeyName="pubDownloads"
                        queryFunction={queryFunction}
                        disabled={downloadDisabled}
                        title={title}
                    />
                </Grid>
            </Grid>
        </>
    );
}
