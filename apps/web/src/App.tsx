import React, { useState } from 'react';
import { AuthFeature } from './features/auth/AuthFeature';
import { ServicesFeature } from './features/services/ServicesFeature';
import { SchedulesFeature } from './features/schedules/SchedulesFeature';
import { BookingsFeature } from './features/bookings/BookingsFeature';
import { SessionsFeature } from './features/sessions/SessionsFeature';
import { MessagingFeature } from './features/messaging/MessagingFeature';
import { ReviewsFeature } from './features/reviews/ReviewsFeature';
import { AdminFeature } from './features/admin/AdminFeature';

type FeatureKey =
  | 'auth'
  | 'services'
  | 'schedules'
  | 'bookings'
  | 'sessions'
  | 'messaging'
  | 'reviews'
  | 'admin';

const NAVIGATION_ITEMS: { key: FeatureKey; label: string; context: string }[] = [
  { key: 'auth', label: 'Identidad UCE', context: 'auth' },
  { key: 'services', label: 'Tutorías', context: 'services' },
  { key: 'schedules', label: 'Horarios', context: 'schedules' },
  { key: 'bookings', label: 'Reservas', context: 'bookings' },
  { key: 'sessions', label: 'Sesiones', context: 'sessions' },
  { key: 'messaging', label: 'Mensajería', context: 'messaging' },
  { key: 'reviews', label: 'Reseñas', context: 'reviews' },
  { key: 'admin', label: 'Administración', context: 'admin' },
];

export default function App() {
  const [activeFeature, setActiveFeature] = useState<FeatureKey>('auth');

  const renderFeature = () => {
    switch (activeFeature) {
      case 'auth':
        return <AuthFeature />;
      case 'services':
        return <ServicesFeature />;
      case 'schedules':
        return <SchedulesFeature />;
      case 'bookings':
        return <BookingsFeature />;
      case 'sessions':
        return <SessionsFeature />;
      case 'messaging':
        return <MessagingFeature />;
      case 'reviews':
        return <ReviewsFeature />;
      case 'admin':
        return <AdminFeature />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1220] text-slate-100 flex flex-col">
      <header className="border-b border-slate-800 bg-[#0B1220]/95 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="h-9 w-9 rounded-lg bg-gradient-to-br from-[#38BDF8] to-[#6366F1] flex items-center justify-center font-bold text-[#0B1220]">
            M
          </span>
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-white">Mentor UCE</h1>
            <p className="text-xs text-slate-400">Plataforma de Tutorías entre Pares</p>
          </div>
        </div>
        <span className="rounded-full border border-[#2DD4BF]/30 bg-[#2DD4BF]/10 px-3 py-1 text-xs font-medium text-[#2DD4BF]">
          @uce.edu.ec · Arquitectura Modular
        </span>
      </header>

      <div className="flex-1 flex flex-col md:flex-row">
        <nav className="w-full md:w-64 border-b md:border-b-0 md:border-r border-slate-800 p-4 space-y-1">
          {NAVIGATION_ITEMS.map((item) => {
            const isActive = activeFeature === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveFeature(item.key)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition flex items-center justify-between ${
                  isActive
                    ? 'bg-[#6366F1]/20 text-[#38BDF8] border border-[#38BDF8]/40'
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                <span className="text-[11px] uppercase tracking-wider text-slate-500">
                  {item.context}
                </span>
              </button>
            );
          })}
        </nav>

        <main className="flex-1 p-6 md:p-8 max-w-5xl">{renderFeature()}</main>
      </div>
    </div>
  );
}
