// src/api/api.ts
import axios from 'axios';
import type { Customer } from '../types/models';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3001';

export async function searchCustomers(params: {
  firstName?: string;
  lastName?: string;
  dateOfBirth?: string;
}): Promise<Customer[]> {
  // Build query params for json-server filtering
  const q: Record<string, string> = {};
  if (params.firstName) q.firstName_like = params.firstName;
  if (params.lastName) q.lastName_like = params.lastName;
  if (params.dateOfBirth) q.dateOfBirth = params.dateOfBirth; // exact match
  const url = `${API_BASE}/customers`;
  const { data } = await axios.get<Customer[]>(url, { params: q });
  return data;
}
