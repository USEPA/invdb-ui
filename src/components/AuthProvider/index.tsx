import { AuthContext } from '@/context/AuthContext';
import { IToken } from '@/models/IToken';
import { IUser } from '@/models/IUser';
import { LocalStorage } from '@/models/LocalStorage';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const AuthProvider = ({ children }) => {
    const navigate = useNavigate();
    const [token, setToken] = useState<IToken>();
    const [user, setUser] = useState<IUser>();

    useEffect(() => {
        // Check if the user object is empty
        if (!user) {
            // Retrieve user object from local storage
            const storedUser = LocalStorage.loadUser();
            const storedToken = LocalStorage.loadToken();
            if (storedUser && storedToken) {
                setUser(storedUser);
                // Check if token is expired or not
                if (isTokenExpired(storedToken.expires_in)) {
                    navigate('/login');
                }
                setToken(storedToken);
            } else {
                // If local storage is empty, redirect to login page
                navigate('/login');
            }
        }
    }, [user, navigate]);
    const login = (token, user) => {
        //setToken(LocalStorage.loadToken())
        setToken(token);
        setUser(user);
        LocalStorage.saveToken(token);
        LocalStorage.saveUser(user);
        navigate('/');
    };

    const logout = () => {
        LocalStorage.removeToken();
        LocalStorage.removeUser();
        navigate('/login', { replace: true });
    };
    const isTokenExpired = (expiresInSeconds: string) => {
        const expiresAt = Date.now() + parseInt(expiresInSeconds) * 1000;
        return Date.now() > expiresAt;
    };

    return (
        <AuthContext.Provider value={{ token, login, logout, user, setUser }}>
            {children}
        </AuthContext.Provider>
    );
};
