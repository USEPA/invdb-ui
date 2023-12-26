import { useContext } from 'react';
import { validateSourceFile } from './validateSourceFile';
import { dimService } from '@/services/dimService';
import { YearUsecaseContext } from '@/context/YearUsecaseContext';
import { ISourceName } from '@/models/ISourceName';
import { sourceFileService } from '@/services/sourceFileService';
import { QueryKey, useQuery } from '@tanstack/react-query';
import FileUpload from '@/components/common/FileUpload';
import { QUERY_KEY } from '@/constants/QueryKey';

export default function SourceFileUpload() {
    const context = useContext(YearUsecaseContext);
    const formDataAdditionalParams = [
        { paramName: 'layer', paramValue: context.usecase.id + '' },
        { paramName: 'year', paramValue: context.year + '' }
    ];
    const invalidateQueryKey: QueryKey = QUERY_KEY.SOURCE_FILES(context.usecase.id, context.year);
    const queryFunction = (formData: FormData) => sourceFileService().createSourceFiles(formData);
    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.SOURCE_NAMES(context.usecase.id),
        queryFn: () => dimService().getSourceNamesByLayer(context.usecase.id)
    });
    if (isLoading) return <div>Loading...</div>;
    const sourceNames: ISourceName[] = data as ISourceName[];
    const validateFunction = (file: File) => validateSourceFile(file, sourceNames, context.year);

    return (
        <FileUpload
            queryFunction={queryFunction}
            invalidateQueryKey={invalidateQueryKey}
            formDataAdditionalParams={formDataAdditionalParams}
            fileValidateFn={validateFunction}
        />
    );
}
