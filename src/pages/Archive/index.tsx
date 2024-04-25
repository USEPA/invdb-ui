import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { Link, Outlet, useLocation } from 'react-router-dom';

export default function Archive() {
    const location = useLocation();

    return (
        <>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={location.pathname} aria-label="Publication Steps">
                    <Tab
                        label="Create an Archive"
                        value="/archive/create"
                        component={Link}
                        to="/archive/create"
                    />
                    <Tab
                        label="Retrieve an Archive"
                        value="/archive/retrieve"
                        component={Link}
                        to="/archive/retrieve"
                    />
                </Tabs>
            </Box>
            <Outlet />
        </>
    );
}
