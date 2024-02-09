import { AuthContext } from '@/context/AuthContext';
import { IUser } from '@/models/IUser';
import { useState } from 'react';

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState('');
    const [user, setUser] = useState<IUser | null>(null);

    const login = (token) => {
        setToken(token);
    };

    const logout = () => {
        setToken('');
        //navigate('/login', { replace: true });
    };

    return (
        <AuthContext.Provider value={{ token, login, logout, user, setUser }}>
            {children}
        </AuthContext.Provider>
    );
};
