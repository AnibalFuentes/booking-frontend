import axios from 'axios';
import { Booking, Service, Review } from '@/types';

// Usar la misma lógica que Angular: apiUrl = window.location.origin + '/api'
const api = axios.create({
  baseURL: typeof window !== 'undefined' ? window.location.origin + '/api' : '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Services
export const getServices = async (): Promise<Service[]> => {
  const response = await api.get('/services');
  return response.data;
};

export const getService = async (id: string): Promise<Service> => {
  const response = await api.get(`/services/${id}`);
  return response.data;
};

export const createService = async (service: Omit<Service, 'id'>): Promise<Service> => {
  const response = await api.post('/services', service);
  return response.data;
};

// Bookings
export const getBookings = async (): Promise<Booking[]> => {
  const response = await api.get('/bookings');
  return response.data;
};

export const getBookingsByEmail = async (email: string): Promise<Booking[]> => {
  const response = await api.get(`/bookings/email/${email}`);
  return response.data;
};

export const createBooking = async (booking: Omit<Booking, 'id' | 'status'>): Promise<Booking> => {
  const response = await api.post('/bookings', booking);
  return response.data;
};

export const updateBookingStatus = async (id: string, status: string): Promise<Booking> => {
  const response = await api.patch(`/bookings/${id}/status`, { status });
  return response.data;
};

// Reviews
export const getReviews = async (): Promise<Review[]> => {
  const response = await api.get('/reviews');
  return response.data;
};

export const getReviewsByService = async (serviceId: string): Promise<Review[]> => {
  const response = await api.get(`/reviews/service/${serviceId}`);
  return response.data;
};

export const createReview = async (review: Omit<Review, 'id' | 'date'>): Promise<Review> => {
  const response = await api.post('/reviews', review);
  return response.data;
};

export const getAverageRating = async (serviceId: string): Promise<{ average: number }> => {
  const response = await api.get(`/reviews/service/${serviceId}/average`);
  return response.data;
};

// Health check
export const healthCheck = async (): Promise<any> => {
  const response = await api.get('/health');
  return response.data;
};