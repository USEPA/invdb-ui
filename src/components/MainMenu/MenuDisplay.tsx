import { Divider, IconButton, Menu, MenuItem } from '@mui/material';
import { useState } from 'react';
import { MdReorder } from 'react-icons/md';
import { Link } from 'react-router-dom';

export function MenuDisplay({ pageTitle }: { pageTitle: string }) {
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
                <MenuItem>
                    <Link to="/dataFile" onClick={handleClose}>
                        Data Files
                    </Link>
                </MenuItem>
                <MenuItem>
                    <Link to="/notImplemented" onClick={handleClose}>
                        Reports
                    </Link>
                </MenuItem>
                <MenuItem>
                    <Link to="/notImplemented" onClick={handleClose}>
                        Quality Control
                    </Link>
                </MenuItem>
                <Divider />
                <MenuItem>
                    <Link to="/notImplemented" onClick={handleClose}>
                        Publication
                    </Link>
                </MenuItem>
                <MenuItem>
                    <Link to="/notImplemented" onClick={handleClose}>
                        Archive
                    </Link>
                </MenuItem>
                <Divider />
                <MenuItem>
                    <Link to="/notImplemented" onClick={handleClose}>
                        Administration
                    </Link>
                </MenuItem>
            </Menu>
        </>
    );
}
