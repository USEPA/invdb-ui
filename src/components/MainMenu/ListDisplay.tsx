import { Box } from '@mui/material';
import { MenuItems } from './items';

export function ListDisplay({ isAdmin = false }: { isAdmin?: boolean }) {
    return (
        <Box sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper', marginTop: '25px' }}>
            Main Menu
            <nav aria-label="main menu">
                <MenuItems isAdmin={isAdmin} />
            </nav>
        </Box>
    );
}
