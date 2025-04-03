import BaseButton from '@/components/base/Button';
import Loading from '@/components/Loading';
import { adminService } from '@/services/adminService';
import {
    DialogContentText,
    FormControl,
    IconButton,
    InputAdornment,
    InputLabel,
    OutlinedInput
} from '@mui/material';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { MdVisibility, MdVisibilityOff } from 'react-icons/md';

export default function ChangePassword({
    isOpen,
    username,
    onClose
}: {
    isOpen: boolean;
    username: string;
    onClose: (message: string, alertType: string) => void;
}) {
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [passwordError, setPasswordError] = useState('');
    const [isDisabled, setDisabled] = useState<boolean>(false);
    const updateQuery = useMutation({
        mutationFn: async ({ password }: { password: string }) =>
            adminService().changePassword(username, password),
        onSuccess: () => {
            onClose('Password changed successfully', 'success');
        },
        onError: (error) => {
            console.log(error);
            setDisabled(false);
            onClose('Password change errored', 'error');
        }
    });
    const handleClickShowPassword = () => setShowPassword(!showPassword);
    const handleClickShowConfirmPassword = () => setShowConfirmPassword(!showConfirmPassword);
    const handleMouseDownPassword = (event) => event.preventDefault();
    const handleSave = () => {
        // Validate passwords
        if (newPassword !== confirmPassword) {
            setPasswordError(
                'Passwords do not match. Please enter matching passwords and try again.'
            );
            return;
        }
        setDisabled(true);
        updateQuery.mutate({
            password: newPassword
        });
    };
    return (
        <>
            {isDisabled && <Loading />}
            <Dialog open={isOpen} onClose={() => onClose('', '')}>
                <DialogTitle>Change Password</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        To change password for user <b>{username}</b>, please enter a new password
                        here.
                    </DialogContentText>

                    <FormControl fullWidth variant="outlined" margin="normal">
                        <InputLabel htmlFor="outlined-adornment-password">New Password</InputLabel>
                        <OutlinedInput
                            id="outlined-adornment-password"
                            type={showPassword ? 'text' : 'password'}
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            endAdornment={
                                <InputAdornment position="end">
                                    <IconButton
                                        aria-label="toggle password visibility"
                                        onClick={handleClickShowPassword}
                                        onMouseDown={handleMouseDownPassword}
                                        edge="end"
                                    >
                                        {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
                                    </IconButton>
                                </InputAdornment>
                            }
                            label="Password"
                        />
                    </FormControl>
                    <FormControl fullWidth margin="normal" variant="outlined">
                        <InputLabel htmlFor="confirm-password">Confirm New Password</InputLabel>
                        <OutlinedInput
                            id="confirm-password"
                            type={showConfirmPassword ? 'text' : 'password'}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            endAdornment={
                                <InputAdornment position="end">
                                    <IconButton
                                        aria-label="toggle password visibility"
                                        onClick={handleClickShowConfirmPassword}
                                        onMouseDown={handleMouseDownPassword}
                                        edge="end"
                                    >
                                        {showConfirmPassword ? (
                                            <MdVisibilityOff />
                                        ) : (
                                            <MdVisibility />
                                        )}
                                    </IconButton>
                                </InputAdornment>
                            }
                            label="Confirm New Password"
                        />
                    </FormControl>
                    {passwordError && <div className="err">{passwordError}</div>}
                </DialogContent>
                <DialogActions>
                    <BaseButton onClick={() => onClose('', '')}>Cancel</BaseButton>
                    <BaseButton onClick={handleSave}>Save</BaseButton>
                </DialogActions>
            </Dialog>
        </>
    );
}
