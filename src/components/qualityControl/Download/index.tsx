import { FileDownload } from '@/components/common/FileDownload';
import { ExportFormat } from '@/constants/ExportFormat';
import { Grid, MenuItem } from '@mui/material';
import Select from '@mui/material/Select';
import { useState } from 'react';
import './styles.scss';
import { dimService } from '@/services/dimService';

export default function QcDiffReportDownload({ dimReportId }: { dimReportId: number }) {
    const queryFunction = (fileIds: number [] ) =>
        dimService().download(fileIds?.[0], selectedOption);
    const [selectedOption, setSelectedOption] = useState(ExportFormat.Excel);
    return (
        <>
            <Grid container>
                <Grid item xs={3}>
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
                        fileIds={[dimReportId]}
                        queryKeyName="qcDiffReportDownload"
                        queryFunction={queryFunction}
                    />
                </Grid>
            </Grid>
        </>
    );
}