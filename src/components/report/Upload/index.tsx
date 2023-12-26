import { useContext } from 'react';
import { validateReport } from './validateReport';
import { YearUsecaseContext } from '@/context/YearUsecaseContext';
import { QueryKey } from '@tanstack/react-query';
import FileUpload from '@/components/common/FileUpload';
import { QUERY_KEY } from '@/constants/QueryKey';
import { reportService } from '@/services/reportService';

export default function ReportUpload() {
    const context = useContext(YearUsecaseContext);
    const formDataAdditionalParams = [
        { paramName: 'layer', paramValue: context.usecase.id + '' },
        { paramName: 'year', paramValue: context.year + '' }
    ];
    const queryKey: QueryKey = QUERY_KEY.REPORTS(context.usecase.id, context.year);
    const queryFunction = (formData: FormData) => reportService().createReports(formData);
    const validateFunction = (file: File) => validateReport(file);

    return (
        <FileUpload
            queryFunction={queryFunction}
            invalidateQueryKey={queryKey}
            formDataAdditionalParams={formDataAdditionalParams}
            fileValidateFn={validateFunction}
        />
    );
}
