import { ISourceFile } from '@/models/ISourceFile';
import { formatDate } from '@/utils/dateUtil';
import Grid from '@mui/material/Unstable_Grid2';
import './styles.scss';

export default function SourceFileSummary({
    sourceFile,
    year,
    layer
}: {
    sourceFile: ISourceFile;
    year: number;
    layer: string;
}) {
    return (
        <Grid container rowSpacing={1}>
            <Grid xs={2}>
                <span className="header">Source Name:</span>
            </Grid>
            <Grid xs={10}>
                <span className="content">{sourceFile.sourceName}</span>
            </Grid>
            <Grid xs={2}>
                <span className="header">File Name:</span>
            </Grid>
            <Grid xs={10}>
                <span className="content">{sourceFile.attachmentName}</span>
            </Grid>
            <Grid xs={2}>
                <span className="header">Date Uploaded:</span>
            </Grid>
            <Grid xs={10}>
                <span className="content">{formatDate(sourceFile.loadedDate + '')}</span>
            </Grid>
            <Grid xs={2}>
                <span className="header">Pub Year:</span>
            </Grid>
            <Grid xs={10}>
                <span className="content">{year}</span>
            </Grid>
            <Grid xs={2}>
                <span className="header">Data Layer:</span>
            </Grid>
            <Grid xs={10}>
                <span className="content">{layer}</span>
            </Grid>
        </Grid>
    );
}
