import { AuthContext } from '@/context/AuthContext';
import { IToken } from '@/models/IToken';
import { IUser } from '@/models/IUser';
import { LocalStorage } from '@/models/LocalStorage';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BaseButton from '../base/Button';

export const AuthProvider = ({ children }) => {
    const navigate = useNavigate();
    const [token, setToken] = useState<IToken>();
    const [user, setUser] = useState<IUser>();
    const [openLogoutDialog, setOpenLogoutDialog] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if the user object is empty
        if (!user || !token) {
            // Retrieve user object from local storage
            const storedUser = LocalStorage.loadUser();
            const storedToken = LocalStorage.loadToken();
            if (storedUser && storedToken) {
                setUser(storedUser);
                // Check if token is expired or not
                if (isTokenExpired(storedToken.expires_at)) {
                    navigate('/login');
                }
                setToken(storedToken);
            } else {
                // If local storage is empty, redirect to login page
                navigate('/login');
            }
        }
        setLoading(false);
    }, [user, token, navigate]);
    const login = (token, user) => {
        //set expiration time
        token.expires_at = token.expires_in ? token.expires_in * 1000 : 0; //Date.now() + (token.expires_in ? token.expires_in : 0) * 1000;
        setToken(token);
        setUser(user);
        LocalStorage.saveToken(token);
        LocalStorage.saveUser(user);
        navigate('/');
    };

    const logout = (sessionTimedout = false) => {
        LocalStorage.removeToken();
        LocalStorage.removeUser();
        if (sessionTimedout) {
            setOpenLogoutDialog(true);
        } else {
            navigate('/login', { replace: true });
        }
    };
    const isTokenExpired = (expiresAt = 0) => {
        return Date.now() > expiresAt;
    };
    const handleLogoutDialogClose = () => {
        setOpenLogoutDialog(false);
        // navigate('/login', { replace: true });
    };

    return (
        <>
            <AuthContext.Provider
                value={{ token, login, logout, user, setUser, isTokenExpired, loading }}
            >
                {children}
            </AuthContext.Provider>
            {openLogoutDialog && (
                <Dialog
                    open={openLogoutDialog}
                    onClose={handleLogoutDialogClose}
                    aria-labelledby="alert-dialog-title"
                    aria-describedby="alert-dialog-description"
                >
                    <DialogTitle id="alert-dialog-title">{'Session Expired'}</DialogTitle>
                    <DialogContent>
                        <DialogContentText id="alert-dialog-description">
                            You have been logged out due to inactivity.
                        </DialogContentText>
                    </DialogContent>
                    <DialogActions>
                        <BaseButton onClick={handleLogoutDialogClose} color="primary" autoFocus>
                            Ok
                        </BaseButton>
                    </DialogActions>
                </Dialog>
            )}
        </>
    );
};
