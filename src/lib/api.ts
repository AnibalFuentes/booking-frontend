import axios from 'axios';
import { Booking, Service, Review } from '@/types';

// API_URL hardcodeado - vacío para usar el mismo dominio
const api = axios.create({
  baseURL: process.env.NODE_ENV === 'development' ? 'http://localhost:8080' : '',
  headers: {
    'Content-Type': 'application/json',
  },
});
// Services
export const getServices = async (): Promise<Service[]> => {
  const response = await api.get('/api/services');
  return response.data;
};

export const getService = async (id: string): Promise<Service> => {
  const response = await api.get(`/api/services/${id}`);
  return response.data;
};

export const createService = async (service: Omit<Service, 'id'>): Promise<Service> => {
  const response = await api.post('/api/services', service);
  return response.data;
};

// Bookings
export const getBookings = async (): Promise<Booking[]> => {
  const response = await api.get('/api/bookings');
  return response.data;
};

export const getBookingsByEmail = async (email: string): Promise<Booking[]> => {
  const response = await api.get(`/api/bookings/email/${email}`);
  return response.data;
};

export const createBooking = async (booking: Omit<Booking, 'id' | 'status'>): Promise<Booking> => {
  const response = await api.post('/api/bookings', booking);
  return response.data;
};

export const updateBookingStatus = async (id: string, status: string): Promise<Booking> => {
  const response = await api.patch(`/api/bookings/${id}/status`, { status });
  return response.data;
};

// Reviews
export const getReviews = async (): Promise<Review[]> => {
  const response = await api.get('/api/reviews');
  return response.data;
};

export const getReviewsByService = async (serviceId: string): Promise<Review[]> => {
  const response = await api.get(`/api/reviews/service/${serviceId}`);
  return response.data;
};

export const createReview = async (review: Omit<Review, 'id' | 'date'>): Promise<Review> => {
  const response = await api.post('/api/reviews', review);
  return response.data;
};

export const getAverageRating = async (serviceId: string): Promise<{ average: number }> => {
  const response = await api.get(`/api/reviews/service/${serviceId}/average`);
  return response.data;
};

// Health check
export const healthCheck = async (): Promise<any> => {
  const response = await api.get('/api/health');
  return response.data;
};