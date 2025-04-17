import epaLogo from '@/assets/images/epa_logo.gif';
import { useAuth } from '@/context/AuthContext';
import ChangePassword from '../adminItems/UserProfile/ChangePassword';
import { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import BaseButton from '../base/Button';
export default function Header() {
    const { user, logout } = useAuth();
    const [changePassword, setChangePassword] = useState(false);
    const [showChangePasswordAlert, setShowChangePasswordAlert] = useState(false);
    const [passwordChangeSuccess, setPasswordChangeSuccess] = useState(false);
    const handlePasswordChange = (message: string, alertType: string) => {
        setChangePassword(false);
        if (alertType === '') {
            return;
        } else {
            if (alertType === 'success') {
                setPasswordChangeSuccess(true);
            } else {
                setPasswordChangeSuccess(false);
            }
            setShowChangePasswordAlert(true);
        }
    };
    return (
        <>
            <div className="logoBox">
                <img src={epaLogo} alt="US Environmental Protection Agency logo" />
                <h3 className="scndLogo"> inventory database and analysis application </h3>
            </div>
            <div id="tabbar">
                <div>
                    <ul id="subtabs">
                        <li id="not">&nbsp;</li>
                    </ul>
                    <div id="welcome" style={{ textAlign: 'right' }}>
                        Hello,{' '}
                        <i>
                            {user?.firstName} {user?.lastName}
                        </i>{' '}
                        <b>|</b>{' '}
                        <a href="" onClick={() => logout()}>
                            Logout
                        </a>{' '}
                        <b>|</b>{' '}
                        <a href="#" onClick={() => setChangePassword(true)}>
                            Change Password
                        </a>
                    </div>
                </div>
            </div>
            {changePassword && user && (
                <ChangePassword
                    isOpen={changePassword}
                    onClose={handlePasswordChange}
                    username={user.userName}
                />
            )}
            {showChangePasswordAlert && (
                <Dialog open={showChangePasswordAlert} aria-labelledby="alert-dialog-title">
                    <DialogTitle id="alert-dialog-title">Password Change</DialogTitle>
                    <DialogContent>
                        {passwordChangeSuccess
                            ? 'Your password has been successfully changed. Please log out and log back in with your new password.'
                            : 'Failed to change password. Please try again.'}
                    </DialogContent>
                    <DialogActions>
                        {passwordChangeSuccess ? (
                            <BaseButton onClick={() => logout()}>Logout</BaseButton>
                        ) : (
                            <BaseButton onClick={() => setShowChangePasswordAlert(false)}>
                                Try Again
                            </BaseButton>
                        )}
                    </DialogActions>
                </Dialog>
            )}
        </>
    );
}
