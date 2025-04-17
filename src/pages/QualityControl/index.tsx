import QcDiffReportDisplay from '@/components/qualityControl/Display';
import QcDiffReportDownload from '@/components/qualityControl/Download';
import QcFilter from '@/components/qualityControl/Filter';
import QcDiffReportSelect from '@/components/qualityControl/Select';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReport } from '@/models/IDimReport';
import { Box, Card, CardContent, Paper } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { useEffect, useState } from 'react';

export default function QcDiffReport() {
    const { usecase, year } = useYearUsecase();
    useEffect(() => {
        document.title = 'InvDB QC Reports';
    });

    const [selectedReport, setSelectedReport] = useState<IDimReport>({
        reportId: 0,
        reportName: '',
        reportTitle: '',
        reportRowsHeader: '',
        reportRefreshDate: '',
        refreshStatus: '',
        reportingYear: 0,
        reportLastGenerated: ''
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
            reportLastGenerated: ''
        });
    }, [usecase.id, year]);

    const [filterValue, setFilterValue] = useState<number>(0);

    function applyFilter(value) {
        setFilterValue(value);
    }

    function showAll() {
        setFilterValue(0);
    }

    return (
        <>
            <Grid container spacing={2}>
                <Grid size={{ xs: 4 }} style={{ display: 'flex' }}>
                    <Paper style={{ flex: 1 }}>
                        <h4>&nbsp;Select Reports</h4>
                        <QcDiffReportSelect
                            selectedReport={selectedReport}
                            setSelectedReport={setSelectedReport}
                        />
                    </Paper>
                </Grid>
                <Grid size={{ xs: 4 }} style={{ display: 'flex' }}>
                    <Paper style={{ flex: 1 }}>
                        <h4>&nbsp;Table Filter</h4>
                        <QcFilter
                            setFilterValue={setFilterValue}
                            filterValue={filterValue}
                            applyFilter={applyFilter}
                            showAll={showAll}
                        />
                    </Paper>
                </Grid>
                <Grid size={{ xs: 4 }} style={{ display: 'flex' }}>
                    <Paper style={{ flex: 1 }}>
                        <h4>&nbsp;Download Report</h4>
                        <QcDiffReportDownload selectedReport={selectedReport} />
                    </Paper>
                </Grid>
                {selectedReport.reportId > 0 && (
                    <Grid size={{ xs: 12 }}>
                        <Box>
                            <Card>
                                <CardContent>
                                    <QcDiffReportDisplay
                                        selectedReport={selectedReport}
                                        filterValue={filterValue}
                                    />
                                </CardContent>
                            </Card>
                        </Box>
                    </Grid>
                )}
            </Grid>
        </>
    );
}
