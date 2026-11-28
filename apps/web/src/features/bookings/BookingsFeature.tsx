import React, { useState } from 'react';

export type BookingStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'REJECTED'
  | 'CANCELLED'
  | 'EXPIRED'
  | 'COMPLETED'
  | 'NO_SHOW';

export interface BookingSummary {
  id: string;
  subject: string;
  studentEmail: string;
  status: BookingStatus;
  virtualRoomUrl?: string;
}

const INITIAL_BOOKINGS: BookingSummary[] = [
  {
    id: 'bkg-101',
    subject: 'Arquitectura de Software',
    studentEmail: 'juan.perez@uce.edu.ec',
    status: 'CONFIRMED',
    virtualRoomUrl: 'https://meet.mentor.uce.edu.ec/room/bkg-101',
  },
  {
    id: 'bkg-102',
    subject: 'Cálculo Diferencial',
    studentEmail: 'maria.lopez@uce.edu.ec',
    status: 'PENDING',
  },
];

export const BookingsFeature: React.FC = () => {
  const [bookings] = useState<BookingSummary[]>(INITIAL_BOOKINGS);

  return (
    <section className="space-y-6">
      <header className="space-y-1">
        <span className="font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#6366F1]">
          Gestión de Reservas
        </span>
        <h2 className="font-display text-[28px] font-bold tracking-[-0.02em] leading-[1.2] text-[#0B1220]">
          Reservas de Tutoría
        </h2>
        <p className="font-sans text-[16px] leading-[1.5] text-[#0B1220]/75">
          Ciclo de estados (RN-15), expiración a las 6h (RN-14), cancelación con regla de 24h (RN-25) y sala virtual automática (RN-16).
        </p>
      </header>

      <div className="space-y-4">
        {bookings.map((booking) => (
          <div
            key={booking.id}
            className="rounded-2xl border border-[#0B1220]/10 bg-[#FFFFFF] p-5 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <h3 className="font-display text-lg font-bold text-[#0B1220]">{booking.subject}</h3>
              <p className="font-sans text-sm text-[#0B1220]/70">
                Estudiante: {booking.studentEmail}
              </p>
              {booking.virtualRoomUrl && (
                <p className="font-sans text-xs font-medium text-[#6366F1] mt-1">
                  Sala virtual: {booking.virtualRoomUrl}
                </p>
              )}
            </div>
            <span
              className={`rounded-full px-3.5 py-1 font-sans text-[12px] font-bold uppercase tracking-[0.14em] ${
                booking.status === 'CONFIRMED'
                  ? 'bg-[#0D9488]/10 text-[#0D9488] border border-[#0D9488]/25'
                  : 'bg-[#38BDF8]/20 text-[#0B1220]'
              }`}
            >
              {booking.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
