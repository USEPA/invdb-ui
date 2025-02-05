import { Box, Collapse, List, ListItemButton, ListItemText } from '@mui/material';
import { useState } from 'react';
import { MdOutlineExpandLess, MdOutlineExpandMore } from 'react-icons/md';
import { Link } from 'react-router-dom';
import { MenuItems } from './items';

export function ListDisplay({ isAdmin = false }: { isAdmin?: boolean }) {
    const [openItem, setOpenItem] = useState(0);
    const handleItemClick = (index: number) => {
        if (index === openItem) {
            // Close the item if it's already open
            setOpenItem(0);
        } else {
            // Open the clicked item
            setOpenItem(index);
        }
    };
    return (
        <Box sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper', marginTop: '25px' }}>
            Main Menu
            <nav aria-label="main menu">
                <MenuItems isAdmin={isAdmin} />
            </nav>
        </Box>
    );
}
