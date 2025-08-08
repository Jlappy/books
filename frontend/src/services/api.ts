import axios, { AxiosError } from 'axios';
import type { AxiosInstance, AxiosResponse } from 'axios';

const LOCAL_API_BASE_URL = import.meta.env.VITE_LOCAL_API_URL || 'http://localhost:5000/api';
const OPEN_LIBRARY_API_BASE_URL = import.meta.env.VITE_OPEN_LIBRARY_API_URL || 'https://openlibrary.org';

const localApiClient: AxiosInstance = axios.create({
    baseURL: LOCAL_API_BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true,
});

const openLibraryApiClient: AxiosInstance = axios.create({
    baseURL: OPEN_LIBRARY_API_BASE_URL,
    timeout: 15000, // Có thể đặt timeout khác cho API bên ngoài
});

localApiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('authToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

localApiClient.interceptors.response.use(
    (response: AxiosResponse) => {
        return response;
    },
    (error: AxiosError) => {
        if (error.response) {
            console.error('Local API Error Response:', error.response.status, error.response.data);
            if (error.response.status === 401) {
                console.warn('Unauthorized: Logging out and redirecting...');
                localStorage.removeItem('authToken');
            }
        } else if (error.request) {
            console.error('Local API No Response:', error.request);
        } else {
            console.error('Local API Request Setup Error:', error.message);
        }
        return Promise.reject(error);
    }
);

export class BaseService {
    get<T>(path: string, isOpenLibrary = false): Promise<T> {
        const client = isOpenLibrary ? openLibraryApiClient : localApiClient;
        return client.get<T>(path).then(response => response.data);
    }

    // Các phương thức khác chỉ gọi đến localApiClient
    post<T>(path: string, body: any): Promise<T> {
        return localApiClient.post<T>(path, body).then(response => response.data);
    }

    put<T>(path: string, body: any): Promise<T> {
        return localApiClient.put<T>(path, body).then(response => response.data);
    }

    delete<T>(path: string): Promise<T> {
        return localApiClient.delete<T>(path).then(response => response.data);
    }

    patch<T>(path: string, body: any): Promise<T> {
        return localApiClient.patch<T>(path, body).then(response => response.data);
    }
}
