import { BaseTabs } from '@/components/base/Tab';
import { BaseTabPanel } from '@/components/base/Tab/BaseTabPanel';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReport } from '@/models/IDimReport';
import { IOnlineReportRowRecord } from '@/models/IOnlineReportRowRecord';
import { IReportingYear } from '@/models/IReportingYear';
import { dimService } from '@/services/dimService';
import { onlineReportService } from '@/services/onlineReportService';
import { Box, CircularProgress } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import React, { useEffect, useRef, useState } from 'react';
import { getTabDefinitions } from './tabDefinitions';
import { sanitizeFileName } from '@/utils/sanitizeFileName';

export default function OnlineReportDisplay({ selectedReport }: { selectedReport: IDimReport }) {
    const { year } = useYearUsecase();
    const tabContainerRef = useRef<HTMLDivElement>(null);
    const [reportRowRecords, setReportRowRecords] = useState<IOnlineReportRowRecord[]>([]);
    const [activeTab, setActiveTab] = useState(0);
    const [reloadKey, setReloadKey] = useState(0);
    const yearsListData = useQuery({
        queryKey: QUERY_KEY.ONLINE_REPORT_YEARS(year),
        queryFn: () => dimService().getTimeSeries(year)
    }).data;
    const yearsList: IReportingYear[] = yearsListData ? yearsListData : [];
    const { data, isLoading, error } = useQuery({
        queryKey: QUERY_KEY.ONLINE_REPORT_DATA(selectedReport.reportId),
        queryFn: () => onlineReportService().getReportRowsMetadata(selectedReport.reportId)
    });
    useEffect(() => {
        setActiveTab(0);
    }, [selectedReport.reportId]);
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
                        emissionsChangeMap: new Map<string, any>(),
                        emissionsKtYrMap: new Map<string, any>()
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
    const tabDefinitions = getTabDefinitions(selectedReport.tabs).map((tab) => ({
        label: tab.label,
        component: tab.component,
        props: {
            selectedReport: selectedReport,
            reportRowRecords: reportRowRecords,
            reload: true,
            year: year,
            yearsList: yearsList,
            recordMapField: tab.recordMapField,
            downloadFileName: sanitizeFileName(`${selectedReport.reportTitle}_${tab.label}`)
        }
    }));
    const tabNames = tabDefinitions.map((tab) => tab.label);
    const handleTabChange = (newValue: number) => {
        setActiveTab(newValue);
        if (tabContainerRef.current) {
            tabContainerRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    };
    return (
        <>
            <h4 ref={tabContainerRef} style={{ margin: '5px' }}>
                Report Title: {selectedReport.reportTitle}
            </h4>
            <BaseTabs tabNames={tabNames} value={activeTab} onTabChange={handleTabChange} />
            <Box style={{ minHeight: '700px' }}>
                {tabDefinitions.map((tab, index) => (
                    <BaseTabPanel value={activeTab} index={index} key={`${index}${reloadKey}`}>
                        {React.createElement(tab.component, tab.props)}
                    </BaseTabPanel>
                ))}
            </Box>
        </>
    );
}
