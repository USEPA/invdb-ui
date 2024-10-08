import { BaseTabs } from '@/components/base/Tab';
import { BaseTabPanel } from '@/components/base/Tab/BaseTabPanel';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReport } from '@/models/IDimReport';
import { onlineReportService } from '@/services/onlineReportService';
import { useQuery } from '@tanstack/react-query';
import React, { useEffect, useState } from 'react';
import { IOnlineReportRowRecord } from '@/models/IOnlineReportRowRecord';
import { CircularProgress } from '@mui/material';
import EmissionsMMTYr from './EmissionsMMTYr';
import EmissionsChange from './EmissionsChange';

export default function OnlineReportDisplay({ selectedReport }: { selectedReport: IDimReport }) {
    const { year } = useYearUsecase();
    const [reportRowRecords, setReportRowRecords] = useState<IOnlineReportRowRecord[]>([]);
    const [activeTab, setActiveTab] = useState(0);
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
                    };
                })
            );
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
    };
    return (
        <>
            <BaseTabs tabNames={tabNames} value={activeTab} onTabChange={handleTabChange} />
            {tabDefinitions.map((tab, index) => (
                <BaseTabPanel value={activeTab} index={index} key={index}>
                    {activeTab === index && React.createElement(tab.component, tab.props)}
                </BaseTabPanel>
            ))}
        </>
    );
}
