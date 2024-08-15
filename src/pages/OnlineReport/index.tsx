import { Box, Card, CardContent, CircularProgress, Grid, Paper } from '@mui/material';
// import OnlineReportDisplay from '@/components/onlineReport/Display';
import { useEffect, useRef } from 'react';
import OnlineReportSelect from '@/components/onlineReport/Select';
import React, {useState} from 'react';
import {render} from "react-dom";
import { CellChange, ChevronCell, Id, ReactGrid, Row } from '@silevis/reactgrid';
import "@silevis/reactgrid/styles.css";
import { useYearUsecase } from '@/context/YearUsecaseContext';
import OnlineReportDownload from '@/components/onlineReport/Download';
import { IDimReport } from '@/models/IDimReport';
import BaseButton from '@/components/base/Button';
import { QUERY_KEY } from '@/constants/QueryKey';
import { dimService } from '@/services/dimService';
import { useQuery } from '@tanstack/react-query';
import { useStore } from '@/store';
import OnlineReportDisplay from '@/components/onlineReport/Display';


export default function OnlineReport() {
    const { usecase, year } = useYearUsecase();
    useEffect(() => {
        document.title = 'InvDB Online Reports';
    });

    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.DIM_ONLINE_REPORTS_DATA_AGE(usecase.id, year),
        queryFn: () => dimService().getOnlineReportDataAge(usecase.id, year)
    });
    const onlineReportsDataAge: String = isLoading ? 'Loading...' : data ? (data as String) : '';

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
    
    return (
        <>
            <Grid container spacing={2}>
                <Grid item xs={4} style={{ display: 'flex' }}>
                    <Paper style={{ flex: 1 }}>
                        <h4>&nbsp;Select Reports</h4>
                        <OnlineReportSelect selectedReport={selectedReport} setSelectedReport={setSelectedReport} /> 
                    </Paper>
                </Grid>
                <Grid item xs={4} style={{ display: 'flex' }}>
                    <Paper style={{ flex: 1 }}>
                        <h4>&nbsp;Age of Data</h4>
                        {selectedReport.reportId != 0 &&
                            <span>
                            <p><b>Data Last Updated:</b> {onlineReportsDataAge.substring(0, onlineReportsDataAge.lastIndexOf('.'))}</p>
                            <p><b>Report Generated:&nbsp;</b> {selectedReport.reportRefreshDate.substring(0, selectedReport.reportRefreshDate.lastIndexOf('.')).replace("T", " ")}   &nbsp;&nbsp;&nbsp;<b> Refresh Status: </b>{selectedReport.refreshStatus}</p>
                            </span>
                        }
                        {selectedReport.reportId == 0 &&
                            <p>
                                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Select a Report
                            </p>
                        }
                    </Paper>
                </Grid>
                <Grid item xs={2} lg={4} style={{ display: 'flex' }}> 
                    <Paper style={{ flex: 1 }}>
                        <h4>&nbsp;Download Report</h4>
                        <OnlineReportDownload selectedReport={selectedReport} />
                    </Paper>
                </Grid>
                {selectedReport.reportId > 0 && <Grid item xs={12} >
                    <Box>
                        <Card>
                            <CardContent >
                                <OnlineReportDisplay selectedReport={selectedReport}/>
                            </CardContent>
                        </Card>
                    </Box>
                </Grid>}
            </Grid>
        </>
    );
}
