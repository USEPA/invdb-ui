import { IToken } from './IToken';
import { IUser } from './IUser';

const TOKEN = 'token_invdb';
const USER = 'user_invdb';

export class LocalStorage {
    static loadToken(): IToken | undefined {
        try {
            const serializedToken = localStorage.getItem(TOKEN);
            if (serializedToken === null) {
                return undefined;
            }
            return JSON.parse(serializedToken);
        } catch (err) {
            return undefined;
        }
    }
    static saveToken(token: IToken) {
        try {
            const serializedToken = JSON.stringify(token);
            localStorage.setItem(TOKEN, serializedToken);
        } catch (err) {
            console.log('unable to save Token to local storage' + err);
            throw err;
        }
    }
    static removeToken() {
        return localStorage.removeItem(TOKEN);
    }
    static loadUser(): IUser | undefined {
        try {
            const serializedUser = localStorage.getItem(USER);
            if (serializedUser === null) {
                return undefined;
            }
            return JSON.parse(serializedUser);
        } catch (err) {
            return undefined;
        }
    }
    static saveUser(user) {
        try {
            const serializedUser = JSON.stringify(user);
            localStorage.setItem(USER, serializedUser);
        } catch (err) {
            console.log('unable to save User to local storage' + err);
            throw err;
        }
    }
    static removeUser() {
        localStorage.removeItem(USER);
    }
}
