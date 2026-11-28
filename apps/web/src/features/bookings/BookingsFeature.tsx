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
      <header>
        <h2 className="text-2xl font-bold text-white">Reservas de Tutoría (bookings)</h2>
        <p className="text-sm text-slate-400">
          Ciclo de estados (RN-15), expiración a las 6h (RN-14), cancelación con regla de 24h (RN-25) y sala virtual automática (RN-16).
        </p>
      </header>

      <div className="space-y-3">
        {bookings.map((booking) => (
          <div
            key={booking.id}
            className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 flex flex-wrap items-center justify-between gap-4"
          >
            <div>
              <h3 className="font-semibold text-white">{booking.subject}</h3>
              <p className="text-xs text-slate-400">Estudiante: {booking.studentEmail}</p>
              {booking.virtualRoomUrl && (
                <p className="text-xs text-[#38BDF8] mt-1">Sala: {booking.virtualRoomUrl}</p>
              )}
            </div>
            <span className="rounded-lg border border-slate-700 bg-[#0B1220] px-3 py-1 text-xs font-semibold text-[#2DD4BF]">
              {booking.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
