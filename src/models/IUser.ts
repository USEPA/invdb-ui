export interface IUser {
    userId: number;
    userName: string;
    firstName: string;
    lastName: string;
    passwordHash?: string;
    specialRoles: string[];
    deactivated?: boolean;
}
