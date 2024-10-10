import { sourceFileService } from '@/services/sourceFileService';
import { FileDelete } from '@/components/common/FileDelete';
import { QUERY_KEY } from '@/constants/QueryKey';
import { QueryKey } from '@tanstack/react-query';
import { useYearUsecase } from '@/context/YearUsecaseContext';

export default function SourceFileDelete({ ids }: { ids: number[] }) {
    const { usecase, year } = useYearUsecase();
    const queryFunction = (fileIds: number[]) => sourceFileService().deleteSourceFiles(fileIds, usecase.id);
    const queryKey: QueryKey = QUERY_KEY.SOURCE_FILES(usecase.id, year);
    return <FileDelete fileIds={ids} invalidateQueryKey={queryKey} queryFunction={queryFunction} />;
}
