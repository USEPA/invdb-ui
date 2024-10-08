import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { onlineReportService } from '@/services/onlineReportService';
import { dateUtil } from '@/utils/dateUtil';
import { useQuery } from '@tanstack/react-query';

export default function AgeOfData({ reportRefreshDate }: { reportRefreshDate: string }) {
    const { usecase, year } = useYearUsecase();

    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.ONLINE_REPORTS_DATA_AGE(usecase.id, year),
        queryFn: () => onlineReportService().getDataAge(usecase.id, year)
    });
    return (
        <>
            <h4>&nbsp;Age of Data</h4>
            <span>
                <p>
                    &nbsp;<b>Data Last Updated:</b>{' '}
                    {isLoading ? 'Loading...' : dateUtil().formatDate(data ? (data as string) : '')}
                </p>
                <p>
                    &nbsp;<b>Report Generated:&nbsp;</b>{' '}
                    {reportRefreshDate
                        ? dateUtil().formatDate(reportRefreshDate)
                        : 'Select a Report'}
                </p>
            </span>
        </>
    );
}
