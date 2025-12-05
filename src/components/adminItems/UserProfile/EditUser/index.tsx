import BaseButton from '@/components/base/Button';
import Loading from '@/components/Loading';
import { AlertType } from '@/constants/AlertType';
import { IUser } from '@/models/IUser';
import { adminService } from '@/services/adminService';
import {
    Checkbox,
    FormControl,
    FormControlLabel,
    FormGroup,
    TextField,
    Typography
} from '@mui/material';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';

export default function EditUser({
    isOpen,
    user,
    onClose,
    refreshUsers
}: {
    isOpen: boolean;
    user: IUser;
    onClose: (message: string, alertType: AlertType) => void;
    refreshUsers: (refresh: boolean) => void;
}) {
    const [firstName, setFirstName] = useState(user.firstName);
    const [lastName, setLastName] = useState(user.lastName);
    const [specialRoles, setSpecialRoles] = useState(user.specialRoles || []);
    const [isDisabled, setDisabled] = useState<boolean>(false);
    const updateQuery = useMutation({
        mutationFn: async (updatedUser: IUser) => adminService().updateUser(updatedUser, 'update'),
        onSuccess: () => {
            refreshUsers(true);
            onClose('Update to user profile was successful', 'success');
        },
        onError: (error) => {
            console.log(error);
            setDisabled(false);
            onClose('Update to user profile errored', 'error');
        }
    });
    const handleRoleChange = (event) => {
        const role = event.target.name;
        setSpecialRoles((prevRoles) =>
            prevRoles.includes(role) ? prevRoles.filter((r) => r !== role) : [...prevRoles, role]
        );
    };
    const handleSave = () => {
        setDisabled(true);
        updateQuery.mutate({
            userId: user.userId,
            userName: user.userName,
            firstName: firstName,
            lastName: lastName,
            specialRoles: specialRoles
        });
    };
    return (
        <>
            {isDisabled && <Loading />}
            <Dialog
                open={isOpen}
                onClose={() => onClose('', '')}
                aria-labelledby="alert-dialog-title"
            >
                <DialogTitle id="alert-dialog-title">Edit User Profile</DialogTitle>
                <DialogContent>
                    <TextField
                        label="Username"
                        value={user.userName}
                        fullWidth
                        margin="normal"
                        disabled
                    />
                    <TextField
                        label="First Name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        fullWidth
                        margin="normal"
                    />
                    <TextField
                        label="Last Name"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        fullWidth
                        margin="normal"
                    />
                    <FormControl component="fieldset" margin="normal">
                        <FormGroup>
                            {['admin'].map((role) => (
                                <FormControlLabel
                                    key={role}
                                    control={
                                        <Checkbox
                                            checked={specialRoles.includes(role)}
                                            onChange={handleRoleChange}
                                            name={role}
                                        />
                                    }
                                    label={role}
                                />
                            ))}
                        </FormGroup>
                    </FormControl>
                    <Typography variant="body2" color="textSecondary">
                        Please note that changing special roles may affect the user's permissions
                        within the system.
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <BaseButton onClick={handleSave}>Save</BaseButton>
                    <BaseButton onClick={() => onClose('', '')}>Cancel</BaseButton>
                </DialogActions>
            </Dialog>
        </>
    );
}
