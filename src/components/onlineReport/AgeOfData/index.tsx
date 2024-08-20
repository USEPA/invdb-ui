import { dimService } from '@/services/dimService';
import { IDimReport } from '@/models/IDimReport';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { useQuery } from '@tanstack/react-query';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useEffect, useState } from 'react';

export default function AgeOfData({ selectedReport, refreshStatus }: { selectedReport: IDimReport, refreshStatus: string }) {
    const { usecase, year } = useYearUsecase();
    const [rptRefreshStatus, setRptRefreshStatus] = useState(selectedReport.refreshStatus);

    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.DIM_ONLINE_REPORTS_DATA_AGE(usecase.id, year),
        queryFn: () => dimService().getOnlineReportDataAge(usecase.id, year)
    });
    const onlineReportsDataAge: String = isLoading ? 'Loading...' : data ? (data as String) : '';

    useEffect(() => {
        setRptRefreshStatus(selectedReport.refreshStatus);
    }, [selectedReport, selectedReport.refreshStatus, refreshStatus, isLoading, data]);

    return (
        <>
            <h4>&nbsp;Age of Data</h4>
            {selectedReport.reportId != 0 &&
                <span>
                <p><b>Data Last Updated:</b> {onlineReportsDataAge.substring(0, onlineReportsDataAge.lastIndexOf('.'))}</p>
                <p><b>Report Generated:&nbsp;</b> {selectedReport.reportRefreshDate.substring(0, selectedReport.reportRefreshDate.lastIndexOf('.')).replace("T", " ")}
                   &nbsp;&nbsp;&nbsp;<b> Refresh Status: </b>{rptRefreshStatus}</p>
                </span>
            }
            {selectedReport.reportId == 0 &&
                <p>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Select a Report
                </p>
            }
        </>
    );
}