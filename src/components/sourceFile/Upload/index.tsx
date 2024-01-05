import { useContext } from 'react';
import { validateSourceFile } from './validateSourceFile';
import { YearUsecaseContext } from '@/context/YearUsecaseContext';
import { ISourceName } from '@/models/ISourceName';
import { sourceFileService } from '@/services/sourceFileService';
import { QueryKey } from '@tanstack/react-query';
import FileUpload from '@/components/common/FileUpload';
import { QUERY_KEY } from '@/constants/QueryKey';

export default function SourceFileUpload({ sourceNames }: { sourceNames: ISourceName[] }) {
    const context = useContext(YearUsecaseContext);
    const formDataAdditionalParams = [
        { paramName: 'layer', paramValue: context.usecase.id + '' },
        { paramName: 'year', paramValue: context.year + '' }
    ];
    const invalidateQueryKey: QueryKey = QUERY_KEY.SOURCE_FILES(context.usecase.id, context.year);
    const queryFunction = (formData: FormData) => sourceFileService().createSourceFiles(formData);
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
