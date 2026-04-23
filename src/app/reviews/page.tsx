'use client';

import { useState, useEffect } from 'react';
import { Review, Service } from '@/types';
import { getReviews, getReviewsByService, getServices } from '@/lib/api';
import ReviewModal from '@/components/ReviewModal';
import toast from 'react-hot-toast';
import { FaStar, FaUser } from 'react-icons/fa';

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [selectedService, setSelectedService] = useState('');
  const [loading, setLoading] = useState(true);
  const [showReviewModal, setShowReviewModal] = useState(false);

  useEffect(() => {
    loadServices();
    loadReviews();
  }, []);

  useEffect(() => {
    if (selectedService) {
      loadReviewsByService(selectedService);
    } else {
      loadReviews();
    }
  }, [selectedService]);

  const loadServices = async () => {
    try {
      const data = await getServices();
      setServices(data);
    } catch (error) {
      toast.error('Error al cargar servicios');
    }
  };

  const loadReviews = async () => {
    try {
      const data = await getReviews();
      setReviews(data);
    } catch (error) {
      toast.error('Error al cargar reseñas');
    } finally {
      setLoading(false);
    }
  };

  const loadReviewsByService = async (serviceId: string) => {
    try {
      const data = await getReviewsByService(serviceId);
      setReviews(data);
    } catch (error) {
      toast.error('Error al filtrar reseñas');
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const renderStars = (rating: number) => {
    return Array(5).fill(0).map((_, i) => (
      <FaStar
        key={i}
        className={i < rating ? 'text-yellow-400' : 'text-gray-300'}
      />
    ));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Reseñas de Clientes</h1>
        <p className="text-gray-600">Lo que dicen nuestros clientes sobre nosotros</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Filtrar por servicio
        </label>
        <select
          value={selectedService}
          onChange={(e) => setSelectedService(e.target.value)}
          className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
        >
          <option value="">Todos los servicios</option>
          {services.map(service => (
            <option key={service.id} value={service.id}>
              {service.name}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <FaStar className="text-6xl text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No hay reseñas para mostrar</p>
            </div>
          ) : (
            reviews.map(review => (
              <div key={review.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <FaUser className="text-gray-400" />
                      <h3 className="font-bold text-gray-800">{review.clientName}</h3>
                    </div>
                    <p className="text-sm text-purple-600">
                      {review.service?.name || 'Servicio'}
                    </p>
                  </div>
                  <div className="flex space-x-1">
                    {renderStars(review.rating)}
                  </div>
                </div>
                <p className="text-gray-600 mb-2">{review.comment}</p>
                <p className="text-xs text-gray-400">{formatDate(review.date)}</p>
              </div>
            ))
          )}
        </div>
      )}

      <div className="mt-8 text-center">
        <button
          onClick={() => setShowReviewModal(true)}
          className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition inline-flex items-center space-x-2"
        >
          <FaStar />
          <span>Dejar una Reseña</span>
        </button>
      </div>

      <ReviewModal
        isOpen={showReviewModal}
        onClose={() => setShowReviewModal(false)}
        onSuccess={() => {
          loadReviews();
          if (selectedService) {
            loadReviewsByService(selectedService);
          }
        }}
      />
    </div>
  );
}