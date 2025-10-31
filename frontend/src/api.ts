import axios from 'axios';
import type { Experience, PromoResponse } from './types';

const API_BASE = import.meta.env.VITE_API_BASE || '/api';

const client = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' }
});

export async function getExperiences(): Promise<Experience[]> {
  const res = await client.get('/experiences');
  return res.data.data as Experience[];
}

export async function getExperience(id: string): Promise<Experience> {
  const res = await client.get(`/experiences/${id}`);
  return res.data.data as Experience;
}

export async function validatePromo(code: string, subtotal: number): Promise<PromoResponse> {
  const res = await client.post('/promo/validate', { code, subtotal });
  return res.data as PromoResponse;
}

export async function createBooking(payload: {
  experienceId: string;
  slotId: string;
  name: string;
  email: string;
  phone?: string;
  qty: number;
  promoCode?: string;
}) {
  const res = await client.post('/bookings', payload);
  return res.data;
}
