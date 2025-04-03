import { IUser } from '@/models/IUser';
import { IconButton, Menu, MenuItem } from '@mui/material';
import { MdReorder } from 'react-icons/md';
import BaseButton from '@/components/base/Button';
import { useState } from 'react';

export default function ActionItems({
    user,
    deactivated = false,
    selectedUser,
    handleEditUserDialog,
    handleChangePasswordDialog,
    handleUserDeactivationAlert
}: {
    user: IUser;
    deactivated: boolean | undefined;
    selectedUser: (user: IUser) => void;
    handleEditUserDialog: (open: boolean) => void;
    handleChangePasswordDialog: (open: boolean) => void;
    handleUserDeactivationAlert: (open: boolean) => void;
}) {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const handleQuery = (event: React.MouseEvent<HTMLButtonElement>, user: IUser) => {
        setAnchorEl(event.currentTarget);
        selectedUser(user);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };
    return (
        <div>
            <IconButton
                aria-label="menu"
                aria-haspopup="true"
                onClick={(event: React.MouseEvent<HTMLButtonElement>) => handleQuery(event, user)}
            >
                <MdReorder />
            </IconButton>
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
                <MenuItem>
                    <BaseButton
                        onClick={() => {
                            handleClose();
                            handleEditUserDialog(true);
                        }}
                        style={{ textTransform: 'none' }}
                        disabled={deactivated}
                    >
                        Edit User Profile
                    </BaseButton>
                </MenuItem>
                <MenuItem>
                    <BaseButton
                        onClick={() => {
                            handleClose();
                            handleChangePasswordDialog(true);
                        }}
                        style={{ textTransform: 'none' }}
                        disabled={deactivated}
                    >
                        Change Password
                    </BaseButton>
                </MenuItem>
                <MenuItem>
                    <BaseButton
                        onClick={() => {
                            handleClose();
                            handleUserDeactivationAlert(true);
                        }}
                        style={{ textTransform: 'none' }}
                    >
                        {deactivated ? 'Activate' : 'Deactivate'} User Account
                    </BaseButton>
                </MenuItem>
            </Menu>
        </div>
    );
}
