import Grid from '@mui/material/Grid2';
import './styles.scss';

export default function SummaryInfo({ data }: { data: string[][] }) {
    return (
        <Grid container rowSpacing={1}>
            {data.map((item, index) => (
                <>
                    <Grid key={`header-${index}`} size={{ xs: 2 }}>
                        <span className="header">{item[0]}</span>
                    </Grid>
                    <Grid key={`content-${index}`} size={{ xs: 10 }}>
                        <span className="content">{item[1]}</span>
                    </Grid>
                </>
            ))}
        </Grid>
    );
}
