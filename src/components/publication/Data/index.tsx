import { PublicationContext } from '@/context/PublicationContext';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import CircularProgress from '@mui/material/CircularProgress';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { QUERY_KEY } from '@/constants/QueryKey';
import { publicationService } from '@/services/publicationService';

export default function PublicationData({ versionId }: { versionId: number }) {
    const location = useLocation();
    const pubObjectQuery = useQuery({
        queryKey: QUERY_KEY.PUB_OBJECTS(versionId),
        queryFn: () => publicationService().getPublicationObjects(versionId)
    });
    return (
        <PublicationContext.Provider
            value={{ pubObjects: pubObjectQuery.data, versionId: versionId }}
        >
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={location.pathname} aria-label="Publication Steps">
                    <Tab
                        label="Unredacted Data Tables"
                        value="/publication/unredacted"
                        component={Link}
                        to="/publication/unredacted"
                    />
                    <Tab
                        label="Refined Data Tables"
                        value="/publication/refined"
                        component={Link}
                        to="/publication/refined"
                    />
                </Tabs>
            </Box>
            {pubObjectQuery.isLoading ? <CircularProgress /> : <Outlet />}
        </PublicationContext.Provider>
    );
}
