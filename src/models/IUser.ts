export interface IUser {
    userName: string;
    firstName: string;
    lastName: string;
    passwordHash?: string;
    specialRoles: string[];
    deactivated?: boolean;
}
