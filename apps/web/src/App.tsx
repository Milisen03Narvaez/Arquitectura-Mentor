import React, { useState } from 'react';
import { MentorLogo } from './components/MentorLogo';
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
  { key: 'services', label: 'Tutorías', context: 'services' },
  { key: 'auth', label: 'Identidad UCE', context: 'auth' },
  { key: 'schedules', label: 'Horarios', context: 'schedules' },
  { key: 'bookings', label: 'Reservas', context: 'bookings' },
  { key: 'sessions', label: 'Sesiones', context: 'sessions' },
  { key: 'messaging', label: 'Mensajería', context: 'messaging' },
  { key: 'reviews', label: 'Reseñas', context: 'reviews' },
  { key: 'admin', label: 'Administración', context: 'admin' },
];

function getInitialFeature(): FeatureKey {
  if (typeof window !== 'undefined') {
    const path = window.location.pathname.replace('/', '') as FeatureKey;
    if (NAVIGATION_ITEMS.some((item) => item.key === path)) {
      return path;
    }
  }
  return 'services';
}

export default function App() {
  const [activeFeature, setActiveFeature] = useState<FeatureKey>(getInitialFeature);

  const renderFeature = () => {
    switch (activeFeature) {
      case 'auth':
        return <AuthFeature />;
      case 'services':
        return (
          <ServicesFeature
            onRequestTutoring={() => setActiveFeature('bookings')}
            onChatWithTutor={() => setActiveFeature('messaging')}
          />
        );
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
    <div className="min-h-screen bg-[#E6F4F8] text-[#0B1220] font-sans flex flex-col">
      <header className="bg-[#0B1220] text-[#FFFFFF] border-b border-white/10 px-6 py-3">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <MentorLogo variant="horizontal" theme="dark" />
            <div className="hidden sm:block h-8 w-px bg-white/15" aria-hidden="true" />
            <div>
              <p className="font-sans text-[12px] uppercase tracking-[0.14em] text-[#38BDF8] font-medium">
                Comunidad UCE
              </p>
              <p className="font-display text-lg font-medium tracking-[-0.02em] text-[#FFFFFF]">
                Hola, ¿Qué quieres aprender hoy?
              </p>
            </div>
          </div>

          <span className="rounded-full border border-[#2DD4BF]/40 bg-[#2DD4BF]/10 px-3.5 py-1.5 font-sans text-[12px] font-medium uppercase tracking-[0.14em] text-[#2DD4BF]">
            @uce.edu.ec · Activo
          </span>
        </div>
      </header>

      <div className="flex-1 mx-auto w-full max-w-7xl flex flex-col md:flex-row gap-6 p-6 md:p-8">
        <nav className="w-full md:w-64 shrink-0">
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#0B1220]/10 p-3 space-y-1">
            <p className="px-3 py-2 font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#0B1220]/60">
              Módulos
            </p>
            {NAVIGATION_ITEMS.map((item) => {
              const isActive = activeFeature === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveFeature(item.key)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition flex items-center justify-between ${
                    isActive
                      ? 'bg-[#6366F1] text-[#FFFFFF]'
                      : 'text-[#0B1220]/80 hover:bg-[#E6F4F8] hover:text-[#0B1220]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`font-sans text-[11px] uppercase tracking-[0.14em] ${
                      isActive ? 'text-[#E6F4F8]' : 'text-[#0B1220]/45'
                    }`}
                  >
                    {item.context}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        <main className="flex-1 min-w-0">{renderFeature()}</main>
      </div>
    </div>
  );
}
