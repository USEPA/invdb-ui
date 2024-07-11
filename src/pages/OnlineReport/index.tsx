import { Box, Card, CardContent, Grid, Paper } from '@mui/material';
import OnlineReportDisplay from '@/components/onlineReport/Display';
import OnlineReportProcess from '@/components/onlineReport/Process';
import { useEffect } from 'react';
import OnlineReportSelect from '@/components/onlineReport/Select';
import React, {useState} from 'react';
import {render} from "react-dom";
import {rows as dataRows, headerRow} from '@/components/base/OnlineReport/rows';
import {columns as dataColumns} from '@/components/base/OnlineReport/columns';
import { CellChange, ChevronCell, Id, ReactGrid, Row } from '@silevis/reactgrid';
import BaseReactGrid from '@/components/base/OnlineReport';
import "@silevis/reactgrid/styles.css";
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { ChevronCellExample } from './chevronCellExample';
import PublicationDownload from '@/components/onlineReport/Download';

export default function OnlineReport() {
    const { usecase, year } = useYearUsecase();
    useEffect(() => {
        document.title = 'InvDB Online Reports';
    });
    return (
        <>
            <Grid container spacing={2}>
                <Grid item xs={4} style={{ display: 'flex' }}>
                    <Paper style={{ flex: 1 }}>
                        <h4>Select Reports</h4>
                        <OnlineReportSelect />
                    </Paper>
                </Grid>
                <Grid item xs={4} style={{ display: 'flex' }}>
                    <Paper style={{ flex: 1 }}>
                        <h4>Age of Data:</h4>
                        <p><b>Report Generated:</b>  2024-07-10 02:20:10 PM</p>
                        <p><b>Data Last Updated:</b> 2024-07-10 02:20:10 PM</p>
                        {/* <OnlineReportProcess /> */}
                    </Paper>
                </Grid>
                <Grid item xs={4} style={{ display: 'flex' }}>
                    <Paper style={{ flex: 1 }}>
                        <h4>Refresh Report Data</h4>
                        <OnlineReportProcess key={usecase.name + '::' + year} />
                    </Paper>
                </Grid>
                <Grid item xs={12}>
                    <Box>
                        <Card>
                            <CardContent>
                                <h4>Report Title:        Table 2-10</h4> 
                                <PublicationDownload ids={[1]} /> 
                                <ChevronCellExample />
                            </CardContent>
                        </Card>
                    </Box>
                </Grid>
            </Grid>
        </>
    );
}
