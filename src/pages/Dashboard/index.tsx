import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDashboardComponent } from '@/models/IDashboardComponent';
import { dashboardService } from '@/services/dashboardService';
import { useQuery } from '@tanstack/react-query';

export default function Dashboard() {
    const { usecase, yearId } = useYearUsecase();
    const { data, isLoading } = useQuery({
        queryKey: QUERY_KEY.DASHBOARD_COMPONENTS(yearId, usecase.id),
        queryFn: () => dashboardService().getOverview(yearId, usecase.id)
    });
    if (isLoading) return <>Loading...</>;
    const components: IDashboardComponent[] = data ? (data as IDashboardComponent[]) : [];
    return (
        <div>
            {components.length <= 0 ? (
                <div>No components available </div>
            ) : (
                <div>
                    {components.map((comp) => (
                        <div key={comp.componentStatusId}>
                            <p>{comp.componentLabel}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
