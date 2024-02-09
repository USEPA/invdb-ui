import { IUser } from '@/models/IUser';
import { createContext, useContext } from 'react';

export const AuthContext = createContext(
    {} as {
        token: string;
        login: (string) => void;
        logout: () => void;
        user: IUser | null;
        setUser: (user: IUser | null) => void;
    }
);

export const useAuth = () => useContext(AuthContext);
