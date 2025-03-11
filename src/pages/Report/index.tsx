import { Box, Card, CardContent, Paper } from '@mui/material';
import Grid from '@mui/material/Grid2';
import ReportDisplay from '@/components/report/Display';
import ReportUpload from '@/components/report/Upload';
import ReportProcess from '@/components/report/Process';
import { useEffect } from 'react';
import ReportSelect from '@/components/report/Select';
import { useYearUsecase } from '@/context/YearUsecaseContext';

export default function Report() {
    const { usecase, year } = useYearUsecase();
    useEffect(() => {
        document.title = 'InvDB Excel Reports';
    });
    return (
        <>
            <Grid container spacing={2}>
                <Grid size={{ xs: 4 }} style={{ display: 'flex' }}>
                    <Paper style={{ flex: 1 }}>
                        <h4>Select Reports</h4>
                        <ReportSelect />
                    </Paper>
                </Grid>
                <Grid size={{ xs: 4 }} style={{ display: 'flex' }}>
                    <Paper style={{ flex: 1 }}>
                        <h4>Upload Reports</h4>
                        <ReportUpload />
                    </Paper>
                </Grid>
                <Grid size={{ xs: 4 }} style={{ display: 'flex' }}>
                    <Paper style={{ flex: 1 }}>
                        <h4>Process Reports (ETL)</h4>
                        <ReportProcess key={usecase.name + '::' + year} />
                    </Paper>
                </Grid>
                <Grid size={{ xs: 12 }}>
                    <Box>
                        <Card>
                            <CardContent>
                                <h4>Reports</h4>
                                <ReportDisplay />
                            </CardContent>
                        </Card>
                    </Box>
                </Grid>
            </Grid>
        </>
    );
}
