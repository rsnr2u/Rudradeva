/**
 * Centralized API utility for communicating with the CodeIgniter 4 backend.
 */

const BASE_URL = 'http://localhost:8080/api';

export interface ApiResponse<T> {
    status: number;
    data: T;
    messages?: any;
}

export const api = {
    /**
     * Generic GET request
     */
    async get<T>(endpoint: string): Promise<T> {
        try {
            const response = await fetch(`${BASE_URL}/${endpoint}`);
            if (!response.ok) {
                throw new Error(`API Error: ${response.statusText}`);
            }
            const result: ApiResponse<T> = await response.json();
            return result.data;
        } catch (error) {
            console.error(`GET ${endpoint} failed:`, error);
            throw error;
        }
    },

    /**
     * Generic POST request
     */
    async post<T>(endpoint: string, data: any): Promise<T> {
        try {
            const response = await fetch(`${BASE_URL}/${endpoint}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });
            if (!response.ok) {
                throw new Error(`API Error: ${response.statusText}`);
            }
            const result: ApiResponse<T> = await response.json();
            return result.data;
        } catch (error) {
            console.error(`POST ${endpoint} failed:`, error);
            throw error;
        }
    },

    /**
     * Generic PUT request
     */
    async put<T>(endpoint: string, data: any): Promise<T> {
        try {
            const response = await fetch(`${BASE_URL}/${endpoint}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });
            if (!response.ok) {
                throw new Error(`API Error: ${response.statusText}`);
            }
            const result: ApiResponse<T> = await response.json();
            return result.data;
        } catch (error) {
            console.error(`PUT ${endpoint} failed:`, error);
            throw error;
        }
    },

    /**
     * Generic DELETE request
     */
    async delete<T>(endpoint: string): Promise<T> {
        try {
            const response = await fetch(`${BASE_URL}/${endpoint}`, {
                method: 'DELETE',
            });
            if (!response.ok) {
                throw new Error(`API Error: ${response.statusText}`);
            }
            const result: ApiResponse<T> = await response.json();
            return result.data;
        } catch (error) {
            console.error(`DELETE ${endpoint} failed:`, error);
            throw error;
        }
    },
};
