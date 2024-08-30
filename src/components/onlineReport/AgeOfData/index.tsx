import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReport } from '@/models/IDimReport';
import { onlineReportService } from '@/services/onlineReportService';
import { dateUtil } from '@/utils/dateUtil';
import { useQuery } from '@tanstack/react-query';

export default function AgeOfData({ selectedReport }: { selectedReport: IDimReport }) {
    const { usecase, year } = useYearUsecase();

    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.ONLINE_REPORTS_DATA_AGE(usecase.id, year),
        queryFn: () => onlineReportService().getDataAge(usecase.id, year)
    });
    const onlineReportsDataAge: string = isLoading ? 'Loading...' : data ? (data as string) : '';

    // console.log(onlineReportsDataAge);
    // console.log(selectedReport.reportRefreshDate);

    const dataAge = dateUtil().formatDate(onlineReportsDataAge);
    const reportAge = dateUtil().formatDate(selectedReport.reportRefreshDate);

    return (
        <>
            <h4>&nbsp;Age of Data</h4>
            {selectedReport.reportId != 0 &&
                <span>
                    <p>&nbsp;<b>Data Last Updated:</b> {dataAge}</p>
                    <p>&nbsp;<b>Report Generated:&nbsp;</b> {reportAge}</p>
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