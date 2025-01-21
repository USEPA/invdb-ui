import { Box, Collapse, List, ListItemButton, ListItemText } from '@mui/material';
import { useState } from 'react';
import { MdOutlineExpandLess, MdOutlineExpandMore } from 'react-icons/md';
import { Link } from 'react-router-dom';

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
                <List>
                    <ListItemButton>
                        <ListItemText>
                            <Link to="/dataFile">Data Files</Link>
                        </ListItemText>
                    </ListItemButton>
                    <ListItemButton onClick={() => handleItemClick(1)}>
                        <ListItemText primary="Reports" />
                        {openItem === 1 ? <MdOutlineExpandLess /> : <MdOutlineExpandMore />}
                    </ListItemButton>
                    <Collapse in={openItem === 1} timeout="auto" unmountOnExit>
                        <List component="div" disablePadding>
                            <ListItemButton sx={{ pl: 4 }}>
                                <Link to="/report">Excel Reports</Link>
                            </ListItemButton>
                            <ListItemButton sx={{ pl: 4 }}>
                                <Link to="/onlineReport">Online Reports</Link>
                            </ListItemButton>
                        </List>
                    </Collapse>
                    <ListItemButton onClick={() => handleItemClick(2)}>
                        <ListItemText primary="Quality Control" />
                        {openItem === 2 ? <MdOutlineExpandLess /> : <MdOutlineExpandMore />}
                    </ListItemButton>
                    <Collapse in={openItem === 2} timeout="auto" unmountOnExit>
                        <List component="div" disablePadding>
                            <ListItemButton sx={{ pl: 4 }}>
                                <Link to="/qcDiffReport">QC Difference Report</Link>
                            </ListItemButton>
                        </List>
                    </Collapse>
                    <ListItemButton onClick={() => handleItemClick(3)}>
                        <ListItemText primary="Publication" />
                        {openItem === 3 ? <MdOutlineExpandLess /> : <MdOutlineExpandMore />}
                    </ListItemButton>
                    <Collapse in={openItem === 3} timeout="auto" unmountOnExit>
                        <List component="div" disablePadding>
                            <ListItemButton sx={{ pl: 4 }}>
                                <Link to="/publication/unredacted">Unredacted Data Tables</Link>
                            </ListItemButton>
                            <ListItemButton sx={{ pl: 4 }}>
                                <Link to="/publication/refined">Refined Data Tables</Link>
                            </ListItemButton>
                        </List>
                    </Collapse>
                    <ListItemButton onClick={() => handleItemClick(4)}>
                        <ListItemText primary="Archives" />
                        {openItem === 4 ? <MdOutlineExpandLess /> : <MdOutlineExpandMore />}
                    </ListItemButton>
                    <Collapse in={openItem === 4} timeout="auto" unmountOnExit>
                        <List component="div" disablePadding>
                            <ListItemButton sx={{ pl: 4 }}>
                                <Link to="/archive/create">Create an Archive</Link>
                            </ListItemButton>
                            <ListItemButton sx={{ pl: 4 }}>
                                <Link to="/archive/retrieve">Retrieve an Archive</Link>
                            </ListItemButton>
                        </List>
                    </Collapse>
                    <ListItemButton onClick={() => handleItemClick(5)}>
                        <ListItemText primary="Quality Analytics" />
                        {openItem === 5 ? <MdOutlineExpandLess /> : <MdOutlineExpandMore />}
                    </ListItemButton>
                    <Collapse in={openItem === 5} timeout="auto" unmountOnExit>
                        <List component="div" disablePadding>
                            <ListItemButton sx={{ pl: 4 }}>
                                <Link to="/qcAnalytics/tool">Tool</Link>
                            </ListItemButton>
                            <ListItemButton sx={{ pl: 4 }}>
                                <Link to="/qcAnalytics/viewer">Viewer</Link>
                            </ListItemButton>
                        </List>
                    </Collapse>
                    {isAdmin && (
                        <ListItemButton>
                            <ListItemText>
                                <Link to="/admin">Application Administration</Link>
                            </ListItemText>
                        </ListItemButton>
                    )}
                </List>
            </nav>
        </Box>
    );
}
