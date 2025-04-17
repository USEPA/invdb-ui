import { Divider, IconButton, Menu, MenuItem } from '@mui/material';
import { useState } from 'react';
import { MdReorder } from 'react-icons/md';
import { Link } from 'react-router-dom';
import { MenuItems } from './items';

export function MenuDisplay({
    pageTitle,
    isAdmin = false
}: {
    pageTitle: string;
    isAdmin?: boolean;
}) {
    const [anchorEl, setAnchorEl] = useState(null);
    const handleClick = (event: any) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };
    return (
        <>
            <h1>
                <IconButton aria-label="menu" aria-haspopup="true" onClick={handleClick}>
                    <MdReorder />
                </IconButton>
                {pageTitle}
            </h1>
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
                <MenuItem>
                    <Link to="/">Home</Link>
                </MenuItem>
                <Divider />
                <MenuItem sx={{ paddingLeft: '0px' }}>
                    <MenuItems isAdmin={isAdmin} handleClose={handleClose} />
                </MenuItem>
                {/* <MenuItem>
                    <Link to="/dataFile" onClick={handleClose}>
                        Data Files
                    </Link>
                </MenuItem>
                 <MenuItem>
                    <Link to="/report" onClick={handleClose}>
                        Excel Reports
                    </Link>
                </MenuItem>
                <MenuItem>
                    <Link to="/onlineReport" onClick={handleClose}>
                        Online Reports
                    </Link>
                </MenuItem>
                <MenuItem>
                    <Link to="/qcDiffReport" onClick={handleClose}>
                        Quality Control
                    </Link>
                </MenuItem>
                <Divider />
                <MenuItem>
                    <Link to="/publication/unredacted" onClick={handleClose}>
                        Publication
                    </Link>
                </MenuItem>
                <MenuItem>
                    <Link to="/archive/create" onClick={handleClose}>
                        Archive
                    </Link>
                </MenuItem>
                <MenuItem>
                    <Link to="/qcAnalytics/tool" onClick={handleClose}>
                        Quality Analytics
                    </Link>
                </MenuItem>
                {isAdmin && [
                    <Divider key="divider" />,
                    <MenuItem key="admin">
                        <Link to="/admin" onClick={handleClose}>
                            Administration
                        </Link>
                    </MenuItem>
                ]} */}
            </Menu>
        </>
    );
}
