import { Box, Card, CardContent, Grid } from '@mui/material';
import ReportDisplay from '@/components/report/Display';
import ReportUpload from '@/components/report/Upload';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import ReportProcess from '@/components/report/Process';
import { useEffect } from 'react';

export default function Report() {
    const { usecase, year } = useYearUsecase();
    useEffect(() => {
        document.title = 'InvDB Reports';
    });
    return (
        <>
            <Grid container spacing={2}>
                <Grid xs={6}>
                    <Box>
                        <Card>
                            <CardContent>
                                <h4>Upload Reports</h4>
                                <ReportUpload key={usecase.name + '::' + year} />
                            </CardContent>
                        </Card>
                    </Box>
                </Grid>
                <Grid xs={6}>
                    <Box>
                        <Card>
                            <CardContent>
                                <h4>Process Reports (ETL)</h4>
                                <ReportProcess />
                            </CardContent>
                        </Card>
                    </Box>
                </Grid>
                <Grid xs={12}>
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
