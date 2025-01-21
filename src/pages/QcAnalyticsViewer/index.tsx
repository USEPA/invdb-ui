import QcAnalyticsViewerNode from '@/components/qcAnalyticsViewer/Node';
import { qualityAnalyticsService } from '@/services/qualityAnalyticsService';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

export default function QcAnalyticsViewer() {
    const [recalcYears, setRecalcYears] = useState<string[]>([]);
    const { data, isLoading } = useQuery({
        queryKey: ['qcViewerColumns'],
        queryFn: () => qualityAnalyticsService().getRecalcYears()
    });
    useEffect(() => {
        if (!isLoading && data) {
            setRecalcYears([...data] as string[]);
        }
    }, [data, isLoading]);
    if (isLoading) return <>Loading...</>;
    return (
        <div>
            <QcAnalyticsViewerNode recalcYears={recalcYears} />
        </div>
    );
}
