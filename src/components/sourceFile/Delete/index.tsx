import { useContext } from 'react';
import { sourceFileService } from '@/services/sourceFileService';
import { FileDelete } from '@/components/common/FileDelete';
import { QUERY_KEY } from '@/constants/QueryKey';
import { YearUsecaseContext } from '@/context/YearUsecaseContext';
import { QueryKey } from '@tanstack/react-query';

export default function SourceFileDelete({ ids }: { ids: number[] }) {
    const context = useContext(YearUsecaseContext);
    const queryFunction = (fileIds: number[]) => sourceFileService().deleteSourceFiles(fileIds);
    const queryKey: QueryKey = QUERY_KEY.SOURCE_FILES(context.usecase.id, context.year);
    return <FileDelete fileIds={ids} invalidateQueryKey={queryKey} queryFunction={queryFunction} />;
}
