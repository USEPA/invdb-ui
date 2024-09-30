import { BaseTabs } from '@/components/base/Tab';
import { BaseTabPanel } from '@/components/base/Tab/BaseTabPanel';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReport } from '@/models/IDimReport';
import { IReportingYear } from '@/models/IReportingYear';
import { dimService } from '@/services/dimService';
import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import EmissionsMMTYr from './EmissionsMMTYr';

export default function OnlineReportDisplay({ selectedReport }: { selectedReport: IDimReport }) {
    const { year } = useYearUsecase();
    const yearsListData = useQuery({
        queryKey: QUERY_KEY.ONLINE_REPORT_YEARS(year),
        queryFn: () => dimService().getTimeSeries(year)
    }).data;
    const yearsList: IReportingYear[] = yearsListData ? yearsListData : [];
    const [activeTab, setActiveTab] = useState(0);
    const tabDefinitions = [
        {
            name: 'Emissions (MMT/yr)',
            component: EmissionsMMTYr,
            props: { selectedReport: selectedReport, yearsList: yearsList, year: year }
        },
        { name: 'Emissions Change', component: () => <h1>Welcome to Tab2</h1> }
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
