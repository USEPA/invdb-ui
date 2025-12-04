import DataTable from '@/components/base/DataTable';
import DisappearingAlert from '@/components/DisappearingAlert';
import { QUERY_KEY } from '@/constants/QueryKey';
import { IUser } from '@/models/IUser';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { adminService } from '@/services/adminService';
import EditUser from './EditUser';
import ChangePassword from './ChangePassword';
import UserStatus from './UserStatus';
import ActionItems from './ActionItems';
import BaseButton from '@/components/base/Button';
import AddUser from './AddUser';
import { AlertType } from '@/constants/AlertType';

export default function AdminUserProfile({ queryEnabled }: { queryEnabled: boolean }) {
    const { refetch, isLoading } = useQuery({
        queryKey: QUERY_KEY.USERS(),
        queryFn: () => adminService().getUsers(),
        enabled: false
    });
    const [users, setUsers] = useState<IUser[]>([]);
    const [message, setMessage] = useState('');
    const [alertType, setAlertType] = useState<AlertType>('success');
    const [editUserDialog, setEditUserDialog] = useState(false);
    const [changePasswordDialog, setChangePasswordDialog] = useState(false);
    const [selectedUser, setSelectedUser] = useState<IUser | null>(null);
    const [userDeactivationAlert, setUserDeactivationAlert] = useState(false);
    const [addUserDialog, setAddUserDialog] = useState(false);
    const [refreshUsers, setRefreshUsers] = useState(false);
    useEffect(() => {
        if (queryEnabled || refreshUsers) {
            setRefreshUsers(false);
            refetch().then((res) => {
                setUsers(res.data ? (res.data as IUser[]) : []);
            });
        }
    }, [queryEnabled, refetch, refreshUsers]);
    const headers: GridColDef[] = [
        {
            field: 'userName',
            headerName: 'Username',
            flex: 0.5
        },
        {
            field: 'firstName',
            headerName: 'First Name',
            flex: 0.5
        },
        {
            field: 'lastName',
            headerName: 'Last Name',
            flex: 0.5
        },
        {
            field: 'specialRoles',
            headerName: 'Special Role(s)',
            flex: 1
            //valueGetter: (value: string[]) => (value ? value.join(', ') : '')
        },
        {
            field: 'deactivated',
            headerName: 'Actions',
            flex: 0.25,
            renderCell: (params: GridRenderCellParams<any, boolean>) => (
                <ActionItems
                    user={params.row}
                    deactivated={params.value}
                    selectedUser={setSelectedUser}
                    handleEditUserDialog={setEditUserDialog}
                    handleChangePasswordDialog={setChangePasswordDialog}
                    handleUserDeactivationAlert={setUserDeactivationAlert}
                />
            )
        }
    ];
    const handleCloseMenuItem = (message = '', alertType: AlertType = '') => {
        setMessage(message);
        setAlertType(alertType);
        if (alertType === 'error') {
            return;
        }
    };
    const handleQueryUpdate = (message: string, alertType: AlertType) => {
        handleCloseMenuItem(message, alertType);
        setEditUserDialog(false);
        setChangePasswordDialog(false);
        setUserDeactivationAlert(false);
        setAddUserDialog(false);
    };
    const handleRefreshUsers = () => {
        setRefreshUsers(true);
    };
    if (isLoading) return <>Loading...</>;
    return (
        <>
            <DataTable columns={headers} rows={users} rowIdColumn="userName" />
            <br />
            <BaseButton onClick={() => setAddUserDialog(true)} variant="contained" color="primary">
                Add User
            </BaseButton>
            {message && (
                <DisappearingAlert message={message} severity={alertType} duration={6000} />
            )}
            {editUserDialog && selectedUser && (
                <EditUser
                    isOpen={editUserDialog}
                    user={selectedUser}
                    onClose={handleQueryUpdate}
                    refreshUsers={handleRefreshUsers}
                />
            )}
            {changePasswordDialog && selectedUser && (
                <ChangePassword
                    username={selectedUser.userName}
                    isOpen={changePasswordDialog}
                    onClose={handleQueryUpdate}
                />
            )}

            {userDeactivationAlert && selectedUser && (
                <UserStatus
                    username={selectedUser.userName}
                    deactivate={!selectedUser.deactivated}
                    isOpen={userDeactivationAlert}
                    onClose={handleQueryUpdate}
                    refreshUsers={handleRefreshUsers}
                />
            )}
            {addUserDialog && (
                <AddUser
                    isOpen={addUserDialog}
                    onClose={handleQueryUpdate}
                    refreshUsers={handleRefreshUsers}
                />
            )}
        </>
    );
}
