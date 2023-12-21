import { Box, Card, CardContent, Grid } from '@mui/material';
import ReportDisplay from '@/components/report/Display';
import { YearUsecaseContext } from '@/context/YearUsecaseContext';
import { useContext } from 'react';
import FileUpload from '@/components/common/FileUpload';

export default function Report() {
    const context = useContext(YearUsecaseContext);
    return (
        <>
            <Grid container spacing={2}>
                <Grid xs={6}>
                    <Box>
                        <Card>
                            <CardContent>
                                <h4>Upload Reports</h4>
                                <FileUpload
                                    fileType="report"
                                    key={context.usecase.name + '::' + context.year}
                                />
                            </CardContent>
                        </Card>
                    </Box>
                </Grid>
                <Grid xs={6}>
                    <Box>
                        <Card>
                            <CardContent>
                                <h4>Process Reports (ETL)</h4>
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
