'use client';

import { useState, useEffect } from 'react';
import { Service } from '@/types';
import { getServices } from '@/lib/api';
import BookingModal from '@/components/BookingModal';
import toast from 'react-hot-toast';
import { FaClock, FaUser } from 'react-icons/fa';

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState<string>();
  const [showBookingModal, setShowBookingModal] = useState(false);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const data = await getServices();
      setServices(data);
    } catch (error) {
      toast.error('Error al cargar servicios');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Nuestros Servicios</h1>
        <p className="text-gray-600">Descubre nuestra selección de servicios profesionales</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map(service => (
          <div key={service.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
            <div className="h-2 bg-gradient-to-r from-purple-600 to-indigo-600"></div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-800">{service.name}</h3>
                <span className="text-2xl font-bold text-purple-600">${service.price}</span>
              </div>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span className="flex items-center">
                  <FaClock className="mr-2" />
                  {service.duration} min
                </span>
                <span className="flex items-center">
                  <FaUser className="mr-2" />
                  Capacidad: {service.maxCapacity}
                </span>
              </div>
              <button
                onClick={() => {
                  setSelectedService(service.id);
                  setShowBookingModal(true);
                }}
                className="w-full bg-purple-50 text-purple-600 py-2 rounded-lg font-semibold hover:bg-purple-100 transition"
              >
                Reservar Ahora
              </button>
            </div>
          </div>
        ))}
      </div>

      <BookingModal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        onSuccess={loadServices}
        selectedServiceId={selectedService}
      />
    </div>
  );
}