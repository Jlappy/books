// services/auth.service.ts
import { BaseService } from './api';
import type {
    IUser,
    ILoginCredentials,
    IRegisterCredentials,
    ILoginResponse,
    IRegisterResponse,
} from '../types/User';
import type { IOverviewStats } from '../types/Overview';

const baseService = new BaseService();
const apiUrl = '/users';

export const AuthService = {
    getCurrentUser: async (): Promise<IUser> => {
        return baseService.get<IUser>(`${apiUrl}/me`);
    },

    login: async (credentials: ILoginCredentials): Promise<ILoginResponse> => {
        return baseService.post<ILoginResponse>(`${apiUrl}/login`, credentials);
    },

    register: async (credentials: IRegisterCredentials): Promise<IRegisterResponse> => {
        return baseService.post<IRegisterResponse>(`${apiUrl}/register`, credentials);
    },

    logout: async (): Promise<void> => {
        await baseService.post(`${apiUrl}/logout`, {});
    },

    getUsersByRole: async (role: string): Promise<IUser[]> => {
        return baseService.get<IUser[]>(`${apiUrl}/by-role?role=${role}`);
    },

    getOverviewStats: async (): Promise<IOverviewStats> => {
        return baseService.get<IOverviewStats>(`${apiUrl}/stats`);
    },
};
