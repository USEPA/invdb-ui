import ConfirmationDialog from '@/components/ConfirmationDialog';
import Loading from '@/components/Loading';
import { AlertType } from '@/constants/AlertType';
import { adminService } from '@/services/adminService';
import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';

export default function UserStatus({
    isOpen,
    username,
    deactivate,
    onClose,
    refreshUsers
}: {
    isOpen: boolean;
    username: string;
    deactivate: boolean;
    onClose: (message: string, alertType: AlertType) => void;
    refreshUsers: (refresh: boolean) => void;
}) {
    const [isDisabled, setDisabled] = useState<boolean>(false);
    const updateQuery = useMutation({
        mutationFn: async () => adminService().updateUserStatus(username, deactivate),
        onSuccess: () => {
            refreshUsers(true);
            setDisabled(false);
            onClose('Update to user status was successful', 'success');
        },
        onError: (error) => {
            console.log(error);
            setDisabled(false);
            onClose('Update to user status errored', 'error');
        }
    });
    const handleUserStatusUpdate = () => {
        setDisabled(true);
        updateQuery.mutate();
    };
    return (
        <>
            {isDisabled && <Loading />}
            <ConfirmationDialog
                open={isOpen}
                onClose={() => onClose('', '')}
                onConfirm={handleUserStatusUpdate}
                dialogTxt="You are about to deactivate/activate this user's account. Are you sure you want to proceed?"
            />
        </>
    );
}
