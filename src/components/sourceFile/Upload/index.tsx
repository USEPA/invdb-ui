import { validateSourceFile } from './validateSourceFile';
import { ISourceName } from '@/models/ISourceName';
import { sourceFileService } from '@/services/sourceFileService';
import { QueryKey } from '@tanstack/react-query';
import FileUpload from '@/components/common/FileUpload';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';

export default function SourceFileUpload({ sourceNames }: { sourceNames: ISourceName[] }) {
    const { usecase, year } = useYearUsecase();
    const formDataAdditionalParams = [
        { paramName: 'layer', paramValue: usecase.id + '' },
        { paramName: 'year', paramValue: year + '' }
    ];
    const invalidateQueryKey: QueryKey = QUERY_KEY.SOURCE_FILES(usecase.id, year);
    const queryFunction = (formData: FormData) => sourceFileService().createSourceFiles(formData);
    const validateFunction = (file: File) => validateSourceFile(file, sourceNames, year, usecase.id);

    return (
        <FileUpload
            queryFunction={queryFunction}
            invalidateQueryKey={invalidateQueryKey}
            formDataAdditionalParams={formDataAdditionalParams}
            fileValidateFn={validateFunction}
            allowCsvJson={year >= 2025}
        />
    );
}
