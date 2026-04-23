'use client';

import { useState } from 'react';
import { Booking } from '@/types';
import { getBookingsByEmail, updateBookingStatus } from '@/lib/api';
import BookingModal from '@/components/BookingModal';
import toast from 'react-hot-toast';
import { FaSearch, FaCalendar, FaClock, FaUser, FaDollarSign } from 'react-icons/fa';

export default function BookingsPage() {
  const [email, setEmail] = useState('');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error('Por favor ingresa un email');
      return;
    }

    setLoading(true);
    try {
      const data = await getBookingsByEmail(email);
      setBookings(data);
      setSearched(true);
      if (data.length === 0) {
        toast('No se encontraron reservas para este email', { icon: 'ℹ️' });
      }
    } catch (error) {
      toast.error('Error al buscar reservas');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (id: string) => {
    if (!confirm('¿Estás seguro de cancelar esta reserva?')) return;

    try {
      await updateBookingStatus(id, 'cancelled');
      toast.success('Reserva cancelada exitosamente');
      const data = await getBookingsByEmail(email);
      setBookings(data);
    } catch (error) {
      toast.error('Error al cancelar la reserva');
    }
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    const labels = {
      pending: 'Pendiente',
      confirmed: 'Confirmada',
      cancelled: 'Cancelada'
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${badges[status as keyof typeof badges]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Mis Reservas</h1>
          <p className="text-gray-600">Gestiona tus citas y reservas</p>
        </div>
        <button
          onClick={() => setShowBookingModal(true)}
          className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition flex items-center space-x-2"
        >
          <FaCalendar />
          <span>Nueva Reserva</span>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <form onSubmit={handleSearch} className="flex gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@email.com"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-gray-800 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition flex items-center space-x-2 disabled:opacity-50"
          >
            <FaSearch />
            <span>Buscar</span>
          </button>
        </form>
      </div>

      {loading && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        </div>
      )}

      {searched && !loading && (
        <div className="space-y-4">
          {bookings.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <FaCalendar className="text-6xl text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No hay reservas para este email</p>
            </div>
          ) : (
            bookings.map(booking => (
              <div key={booking.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">
                      {booking.service?.name || 'Servicio'}
                    </h3>
                    <p className="text-sm text-gray-500">Reserva #{booking.id}</p>
                  </div>
                  {getStatusBadge(booking.status)}
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <FaCalendar className="text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Fecha</p>
                      <p className="font-semibold">{formatDate(booking.date)}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <FaClock className="text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Hora</p>
                      <p className="font-semibold">{booking.time}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <FaUser className="text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Cliente</p>
                      <p className="font-semibold">{booking.clientName}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <FaDollarSign className="text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Precio</p>
                      <p className="font-semibold text-purple-600">
                        ${booking.service?.price || 0}
                      </p>
                    </div>
                  </div>
                </div>
                
                {booking.status === 'pending' && (
                  <div className="mt-4 flex justify-end">
                    <button
                      onClick={() => handleCancelBooking(booking.id)}
                      className="text-red-600 hover:text-red-700 text-sm font-medium"
                    >
                      Cancelar Reserva
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      <BookingModal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        onSuccess={() => {
          if (email) {
            handleSearch({ preventDefault: () => {} } as any);
          }
        }}
      />
    </div>
  );
}