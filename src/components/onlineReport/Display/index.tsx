import { BaseTabs } from '@/components/base/Tab';
import { BaseTabPanel } from '@/components/base/Tab/BaseTabPanel';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReport } from '@/models/IDimReport';
import { IOnlineReportRowRecord } from '@/models/IOnlineReportRowRecord';
import { onlineReportService } from '@/services/onlineReportService';
import { Box, CircularProgress } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import React, { useEffect, useRef, useState } from 'react';
import EmissionsChange from './EmissionsChange';
import EmissionsMMTYr from './EmissionsMMTYr';

export default function OnlineReportDisplay({ selectedReport }: { selectedReport: IDimReport }) {
    const { year } = useYearUsecase();
    const tabContainerRef = useRef<HTMLDivElement>(null);
    const [reportRowRecords, setReportRowRecords] = useState<IOnlineReportRowRecord[]>([]);
    const [activeTab, setActiveTab] = useState(0);
    const [reloadKey, setReloadKey] = useState(0);
    const { data, isLoading, error } = useQuery({
        queryKey: QUERY_KEY.ONLINE_REPORT_DATA(selectedReport.reportId),
        queryFn: () => onlineReportService().getReportRowsMetadata(selectedReport.reportId)
    });
    useEffect(() => {
        if (!isLoading && data) {
            setReportRowRecords(
                data.map((d) => {
                    return {
                        reportId: d.reportId,
                        reportRowId: d.reportRowId,
                        rowGroup: d.rowGroup,
                        rowSubgroup: d.rowSubgroup,
                        rowTitle: d.rowTitle,
                        emissionsMap: new Map<string, any>(),
                        emissionsChangeMap: new Map<string, any>()
                    } as IOnlineReportRowRecord;
                })
            );
            setReloadKey((prevKey) => prevKey + 1);
        }
    }, [data, isLoading]);
    if (isLoading) {
        return <CircularProgress />;
    }
    if (error) {
        return <div>Error fetching report data</div>;
    }

    // Now assign your tabs and show tabs
    const tabDefinitions = [
        {
            name: 'Emissions (MMT/yr)',
            component: EmissionsMMTYr,
            props: {
                selectedReport: selectedReport,
                reportRowRecords: reportRowRecords,
                year: year
            }
        },
        {
            name: 'Emissions Change',
            component: EmissionsChange,
            props: {
                selectedReport: selectedReport,
                reportRowRecords: reportRowRecords
            }
        }
    ];
    const tabNames = tabDefinitions.map((tab) => tab.name);
    const handleTabChange = (newValue: number) => {
        setActiveTab(newValue);
        if (tabContainerRef.current) {
            tabContainerRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    };
    return (
        <>
            {/* <Grid size={{ xs: 12 }} component="div"> */}
            {/* <RefreshReport selectedReport={selectedReport} onRefresh={handleTabRefresh} setSelectedReport={setSelectedReport} /> */}
            {/* </Grid> */}
            <h4 style={{ margin: '5px' }}>Report Title: {selectedReport.reportTitle}</h4>
            <BaseTabs tabNames={tabNames} value={activeTab} onTabChange={handleTabChange} />
            <Box ref={tabContainerRef} style={{ minHeight: '700px' }}>
                {tabDefinitions.map((tab, index) => (
                    <BaseTabPanel value={activeTab} index={index} key={`${index}${reloadKey}`}>
                        {activeTab === index && React.createElement(tab.component, tab.props)}
                    </BaseTabPanel>
                ))}
            </Box>
        </>
    );
}
