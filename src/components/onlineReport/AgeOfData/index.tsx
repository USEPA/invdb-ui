import { onlineReportService } from '@/services/onlineReportService';
import { IDimReport } from '@/models/IDimReport';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { useQuery } from '@tanstack/react-query';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useEffect, useState } from 'react';

export default function AgeOfData({ selectedReport }: { selectedReport: IDimReport }) {
    const { usecase, year } = useYearUsecase();

    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.DIM_ONLINE_REPORTS_DATA_AGE(usecase.id, year),
        queryFn: () => onlineReportService().getDataAge(usecase.id, year)
    });
    const onlineReportsDataAge: String = isLoading ? 'Loading...' : data ? (data as String) : '';

    return (
        <>
            <h4>&nbsp;Age of Data</h4>
            {selectedReport.reportId != 0 && (
                <span>
                    <p>
                        &nbsp;<b>Data Last Updated:</b>{' '}
                        {onlineReportsDataAge.substring(0, onlineReportsDataAge.lastIndexOf('.'))}
                    </p>
                    <p>
                        &nbsp;<b>Report Generated:&nbsp;</b>{' '}
                        {selectedReport.reportRefreshDate
                            .substring(0, selectedReport.reportRefreshDate.lastIndexOf('.'))
                            .replace('T', ' ')}
                    </p>
                </span>
            )}
            {selectedReport.reportId == 0 && (
                <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Select a Report</p>
            )}
        </>
    );
}
