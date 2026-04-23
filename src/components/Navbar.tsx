'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaCut, FaCalendar, FaStar } from 'react-icons/fa';

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <FaCut className="text-2xl" />
            <span className="text-xl font-bold">Barbería & Spa</span>
          </Link>
          
          <div className="flex space-x-6">
            <Link
              href="/services"
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition ${
                isActive('/services') 
                  ? 'bg-white/20' 
                  : 'hover:bg-white/10'
              }`}
            >
              <FaCut />
              <span>Servicios</span>
            </Link>
            
            <Link
              href="/bookings"
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition ${
                isActive('/bookings') 
                  ? 'bg-white/20' 
                  : 'hover:bg-white/10'
              }`}
            >
              <FaCalendar />
              <span>Reservas</span>
            </Link>
            
            <Link
              href="/reviews"
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition ${
                isActive('/reviews') 
                  ? 'bg-white/20' 
                  : 'hover:bg-white/10'
              }`}
            >
              <FaStar />
              <span>Reseñas</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}