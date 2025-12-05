import BaseButton from '@/components/base/Button';
import PasswordChange from '@/components/common/PasswordChange';
import Loading from '@/components/Loading';
import { AlertType } from '@/constants/AlertType';
import { adminService } from '@/services/adminService';
import { DialogContentText } from '@mui/material';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';

export default function ChangePassword({
    isOpen,
    username,
    onClose
}: {
    isOpen: boolean;
    username: string;
    onClose: (message: string, alertType: AlertType) => void;
}) {
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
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
                    <PasswordChange
                        newPassword={newPassword}
                        setNewPassword={setNewPassword}
                        confirmPassword={confirmPassword}
                        setConfirmPassword={setConfirmPassword}
                    />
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
