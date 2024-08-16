import { Box, Card, CardContent, CircularProgress, Grid, Paper } from '@mui/material';
// import OnlineReportDisplay from '@/components/onlineReport/Display';
import { useEffect, useRef } from 'react';
import React, {useState} from 'react';
import {render} from "react-dom";
import { CellChange, ChevronCell, Id, ReactGrid, Row } from '@silevis/reactgrid';
import "@silevis/reactgrid/styles.css";
import { useYearUsecase } from '@/context/YearUsecaseContext';
import QcDiffReportDownload from '@/components/qualityControl/Download';
import { IDimReport } from '@/models/IDimReport';
import BaseButton from '@/components/base/Button';
import { QUERY_KEY } from '@/constants/QueryKey';
import { dimService } from '@/services/dimService';
import { useQuery } from '@tanstack/react-query';
import QcDiffReportDisplay from '@/components/qualityControl/Display';
import QcFilter from '@/components/qualityControl/Filter';
import QcRefreshReport from '@/components/qualityControl/Refresh';
import QcDiffReportSelect from '@/components/qualityControl/Select';



export default function QcDiffReport() {
    const { usecase, year } = useYearUsecase();
    useEffect(() => {
        document.title = 'InvDB QC Reports';
    });

    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.DIM_QC_COMP_REPORTS_DATA_AGE(usecase.id, year),
        queryFn: () => dimService().getOnlineReportDataAge(usecase.id, year)
    });
    const onlineReportsDataAge: String = isLoading ? 'Loading...' : data ? (data as String) : '';
    
    const [selectedReport, setSelectedReport] = useState<IDimReport>({
        reportId: 0,
        reportName: '',
        reportTitle: '',
        reportRowsHeader: '',
        reportExecDate: '',
        reportingYear: 0,
        reportLastGenerated: ''
    });

    const [filterValue, setFilterValue] = useState<number>(0);

    function applyFilter(value) {
        setFilterValue(value);
    };
    
    function showAll(){
        setFilterValue(0);
    };

   
    return (
        <>
            <Grid container spacing={2}>
            <Grid item xs={4} style={{ display: 'flex' }}>
                    <Paper style={{ flex: 1 }}>
                        <h4>&nbsp;Select Reports</h4>
                        <QcDiffReportSelect selectedReport={selectedReport} setSelectedReport={setSelectedReport} /> 
                    </Paper>
                </Grid>
                <Grid item xs={4} style={{ display: 'flex' }}>
                    <Paper style={{ flex: 1 }}>
                        <h4>&nbsp;Table Filter</h4>
                        <QcFilter setFilterValue={setFilterValue} filterValue={filterValue} applyFilter={applyFilter} showAll={showAll} />
                    </Paper>
                </Grid>                 
                <Grid item xs={4} style={{ display: 'flex' }}>
                    <Paper style={{ flex: 1 }}>
                        <h4>&nbsp;Download Report</h4>
                        <QcDiffReportDownload selectedReport={selectedReport} />
                    </Paper>
                </Grid>
                <Grid item xs={12}>
                    <Box>
                        <Card>
                            <CardContent>
                                <QcDiffReportDisplay selectedReport={selectedReport} filterValue={filterValue}/>
                            </CardContent>
                        </Card>
                    </Box>
                </Grid>
            </Grid>
        </>
    );
}
