import { qualityAnalyticsService } from '@/services/qualityAnalyticsService';
import { useQuery } from '@tanstack/react-query';

export default function Testfile() {
    const listFiles = useQuery({
        queryKey: ['filesinbuck'],
        queryFn: () => qualityAnalyticsService().listitems()
    });
    const { isLoading, data } = useQuery({
        queryKey: ['abc'],
        queryFn: () => qualityAnalyticsService().verifys3files()
    });
    if (isLoading) return <div>Loading...</div>;
    return <>Items in bucket: {data}</>;
}
