import { QUERY_KEY } from '@/constants/QueryKey';
import { usePublication } from '@/context/PublicationContext';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { useQuery } from '@tanstack/react-query';

export default function Refined() {
    // const {version} = usePublication();
    // const { data, isLoading, refetch } = useQuery({
    //     queryKey: QUERY_KEY.JOB_EVENT(jobName, usecase.id, year),
    //     queryFn: () => jobService().getJobEvent(jobName, usecase.id, year)
    // });
    return (
        <Box>
            <Card>
                <CardContent>
                    <h4>Refined Data Tables</h4>
                </CardContent>
            </Card>
        </Box>
    );
}
