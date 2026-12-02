import type { Customer, CustomerInput, User } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
let token = localStorage.getItem('token');
export const setToken = (value: string | null) => { token = value; if (value) localStorage.setItem('token', value); else localStorage.removeItem('token'); };
async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Something went wrong');
  return data as T;
}
export const api = {
  register: (input: { name: string; email: string; password: string }) => request<{ user: User; message: string }>('/users', { method: 'POST', body: JSON.stringify(input) }),
  login: (input: { email: string; password: string }) => request<{ token: string; user: User; message: string }>('/auth/login', { method: 'POST', body: JSON.stringify(input) }),
  me: () => request<{ user: User }>('/auth/me'),
  customers: () => request<{ customers: Customer[] }>('/customers'),
  createCustomer: (input: CustomerInput) => request<{ customer: Customer }>('/customers', { method: 'POST', body: JSON.stringify(input) }),
  updateCustomer: (id: string, input: CustomerInput) => request<{ customer: Customer }>(`/customers/${id}`, { method: 'PATCH', body: JSON.stringify(input) }),
  deleteCustomer: (id: string) => request<{ message: string }>(`/customers/${id}`, { method: 'DELETE' })
};
