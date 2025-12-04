import BaseButton from '@/components/base/Button';
import PasswordChange from '@/components/common/PasswordChange';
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

export default function AddUser({
    isOpen,
    onClose,
    refreshUsers
}: {
    isOpen: boolean;
    onClose: (message: string, alertType: AlertType) => void;
    refreshUsers: (refresh: boolean) => void;
}) {
    const [username, setUsername] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [specialRoles, setSpecialRoles] = useState<string[]>([]);
    const [isDisabled, setDisabled] = useState<boolean>(false);
    const [passwordError, setPasswordError] = useState('');
    const updateQuery = useMutation({
        mutationFn: async (newUser: IUser) => adminService().registerUser(newUser),
        onSuccess: () => {
            refreshUsers(true);
            onClose('New user added successfully', 'success');
        },
        onError: (error) => {
            console.log(error);
            setDisabled(false);
            onClose('New user addition errored', 'error');
        }
    });
    const handleRoleChange = (event) => {
        const role = event.target.name;
        setSpecialRoles((prevRoles) =>
            prevRoles.includes(role) ? prevRoles.filter((r) => r !== role) : [...prevRoles, role]
        );
    };
    const handleSave = () => {
        if (newPassword !== confirmPassword) {
            setPasswordError(
                'Passwords do not match. Please enter matching passwords and try again.'
            );
            return;
        }
        setDisabled(true);
        updateQuery.mutate({
            userId: 0,
            userName: username,
            firstName: firstName,
            lastName: lastName,
            passwordHash: newPassword,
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
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        fullWidth
                        margin="normal"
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
                    <PasswordChange
                        newPassword={newPassword}
                        setNewPassword={setNewPassword}
                        confirmPassword={confirmPassword}
                        setConfirmPassword={setConfirmPassword}
                    />
                    {passwordError && <div className="err">{passwordError}</div>}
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
