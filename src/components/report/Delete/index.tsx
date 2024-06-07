import { FileDelete } from '@/components/common/FileDelete';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { reportService } from '@/services/reportService';
import { QueryKey } from '@tanstack/react-query';

export default function ReportDelete({ ids }: { ids: number[] }) {
    const { usecase, year } = useYearUsecase();
    const queryFunction = (fileIds: number[]) => reportService().deleteReports(fileIds);
    const queryKey: QueryKey = QUERY_KEY.REPORTS(usecase.id, year);
    return <FileDelete fileIds={ids} invalidateQueryKey={queryKey} queryFunction={queryFunction} />;
}
