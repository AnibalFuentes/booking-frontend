'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { healthCheck } from '@/lib/api';
import { FaCut, FaCalendar, FaStar } from 'react-icons/fa';

export default function Home() {
  const [apiStatus, setApiStatus] = useState<'checking' | 'connected' | 'error'>('checking');

  useEffect(() => {
    const checkApi = async () => {
      try {
        await healthCheck();
        setApiStatus('connected');
      } catch (error) {
        setApiStatus('error');
      }
    };
    checkApi();
  }, []);


  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          Barbería & Spa
        </h1>
        <p className="text-xl text-gray-600">
          Reserva tu cita y disfruta de nuestros servicios profesionales
        </p>
        <div className="mt-4">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${
            apiStatus === 'connected' 
              ? 'bg-green-100 text-green-800' 
              : apiStatus === 'error'
              ? 'bg-red-100 text-red-800'
              : 'bg-yellow-100 text-yellow-800'
          }`}>
            API: {apiStatus === 'connected' ? 'Conectada' : apiStatus === 'error' ? 'Error' : 'Verificando...'}
          </span>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <Link href="/services">
          <div className="bg-white rounded-xl shadow-md p-8 text-center hover:shadow-xl transition cursor-pointer">
            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaCut className="text-4xl text-purple-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Servicios</h2>
            <p className="text-gray-600">
              Descubre nuestra selección de servicios profesionales
            </p>
          </div>
        </Link>

        <Link href="/bookings">
          <div className="bg-white rounded-xl shadow-md p-8 text-center hover:shadow-xl transition cursor-pointer">
            <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaCalendar className="text-4xl text-indigo-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Reservas</h2>
            <p className="text-gray-600">
              Gestiona tus citas y reserva tu próximo servicio
            </p>
          </div>
        </Link>

        <Link href="/reviews">
          <div className="bg-white rounded-xl shadow-md p-8 text-center hover:shadow-xl transition cursor-pointer">
            <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaStar className="text-4xl text-yellow-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Reseñas</h2>
            <p className="text-gray-600">
              Lee y comparte experiencias con nuestros servicios
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}