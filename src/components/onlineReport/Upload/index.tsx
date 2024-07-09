import { validateReport } from './validateReport';
import { QueryKey } from '@tanstack/react-query';
import FileUpload from '@/components/common/FileUpload';
import { QUERY_KEY } from '@/constants/QueryKey';
import { reportService } from '@/services/reportService';
import { useYearUsecase } from '@/context/YearUsecaseContext';

export default function ReportUpload() {
    const { usecase, year } = useYearUsecase();
    const formDataAdditionalParams = [
        { paramName: 'layer', paramValue: usecase.id + '' },
        { paramName: 'year', paramValue: year + '' }
    ];
    const queryKey: QueryKey = QUERY_KEY.REPORTS(usecase.id, year);
    const queryFunction = (formData: FormData) => reportService().createReports(formData);
    const validateFunction = (file: File) => validateReport(file, usecase.name);

    return (
        <FileUpload
            queryFunction={queryFunction}
            invalidateQueryKey={queryKey}
            formDataAdditionalParams={formDataAdditionalParams}
            fileValidateFn={validateFunction}
        />
    );
}
