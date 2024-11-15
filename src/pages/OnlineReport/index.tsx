import AgeOfData from '@/components/onlineReport/AgeOfData';
import OnlineReportDisplay from '@/components/onlineReport/Display';
import OnlineReportDownload from '@/components/onlineReport/Download';
import RefreshReport from '@/components/onlineReport/Refresh';
import OnlineReportSelect from '@/components/onlineReport/Select';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReport } from '@/models/IDimReport';
import { Box, Card, CardContent, Paper } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { useEffect, useState } from 'react';

export default function OnlineReport() {
    const { usecase, year } = useYearUsecase();
    useEffect(() => {
        document.title = 'InvDB Online Reports';
    });

    const [selectedReport, setSelectedReport] = useState<IDimReport>({
        reportId: 0,
        reportName: '',
        reportTitle: '',
        reportRowsHeader: '',
        reportRefreshDate: '',
        refreshStatus: '',
        reportingYear: 0,
        reportLastGenerated: '',
        tabs: []
    });

    useEffect(() => {
        setSelectedReport({
            reportId: 0,
            reportName: '',
            reportTitle: '',
            reportRowsHeader: '',
            reportRefreshDate: '',
            refreshStatus: '',
            reportingYear: 0,
            reportLastGenerated: '',
            tabs: []
        });
    }, [usecase.id, year]);

    return (
        <>
            <Grid container spacing={2}>
                <Grid style={{ display: 'flex' }} size={{ xs: 6 }} component="div">
                    <Paper style={{ flex: 1 }}>
                        <h4>&nbsp;Select Reports</h4>
                        <OnlineReportSelect
                            key={`${usecase.id}::${year}`}
                            setSelectedReport={setSelectedReport}
                        />
                    </Paper>
                </Grid>
                <Grid style={{ display: 'flex' }} size={{ xs: 6 }} component="div">
                    <Paper style={{ flex: 1 }}>
                        <AgeOfData
                            reportRefreshDate={selectedReport.reportRefreshDate}
                            reportId={selectedReport.reportId}
                        />
                    </Paper>
                </Grid>
                {/* <Grid style={{ display: 'flex' }} size={{ xs: 2, lg: 4 }} component="div">
                    <Paper style={{ flex: 1 }}>
                        <h4>&nbsp;Download Report</h4>
                        <OnlineReportDownload selectedReport={selectedReport} />
                    </Paper>
                </Grid> */}
                {selectedReport.reportId > 0 && (
                    <>
                        <Grid size={{ xs: 12 }} component="div">
                            <RefreshReport
                                reportId={selectedReport.reportId}
                                selectedReport={selectedReport}
                                setSelectedReport={setSelectedReport}
                            />
                        </Grid>

                        <Grid size={{ xs: 12 }} component="div">
                            <Box>
                                <Card>
                                    <CardContent>
                                        <OnlineReportDisplay selectedReport={selectedReport} />
                                    </CardContent>
                                </Card>
                            </Box>
                        </Grid>
                    </>
                )}
            </Grid>
        </>
    );
}
