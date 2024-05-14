import { FileDownload } from '@/components/common/FileDownload';
import { ExportFormat } from '@/constants/ExportFormat';
import { publicationService } from '@/services/publicationService';
import { Grid, MenuItem } from '@mui/material';
import Select from '@mui/material/Select';
import { useState } from 'react';
import './styles.scss';

export default function PublicationDownload({ ids }: { ids: number[] }) {
    const queryFunction = (fileIds: number[]) =>
        publicationService().download(fileIds, selectedOption);
    const [selectedOption, setSelectedOption] = useState(ExportFormat.Excel);
    return (
        <>
            <Grid container>
                <Grid item xs={9} lg={10}></Grid>
                <Grid item xs={1}>
                    <Select size="small" value={selectedOption} label="Version" fullWidth>
                        {Object.entries(ExportFormat).map(([key, value], index) => (
                            <MenuItem
                                value={key}
                                key={index}
                                aria-label={key + ''}
                                onClick={() => setSelectedOption(ExportFormat[key])}
                            >
                                {value}
                            </MenuItem>
                        ))}
                    </Select>
                </Grid>
                <Grid item xs={2} lg={1}>
                    <FileDownload
                        fileIds={ids}
                        queryKeyName="pubDownloads"
                        queryFunction={queryFunction}
                    />
                </Grid>
            </Grid>
        </>
    );
}
