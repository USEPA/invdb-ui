import { IToken } from '@/models/IToken';
import { IUser } from '@/models/IUser';
import { createContext, useContext } from 'react';

export const AuthContext = createContext(
    {} as {
        token: IToken | undefined;
        login: (token: IToken, user: IUser) => void;
        logout: (sessionTimedout?: boolean) => void;
        user: IUser | undefined;
        setUser: (user: IUser) => void;
        isTokenExpired: (number) => boolean;
        loading: boolean;
    }
);

export const useAuth = () => useContext(AuthContext);
