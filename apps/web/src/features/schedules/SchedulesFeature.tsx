import React, { useState } from 'react';

export type TimeSlotStatus = 'FREE' | 'RESERVED';

export interface TimeSlotItem {
  id: string;
  dateLabel: string;
  startTime: string;
  endTime: string;
  status: TimeSlotStatus;
}

const INITIAL_SLOTS: TimeSlotItem[] = [
  { id: 'slot-1', dateLabel: 'Lunes 30 Nov', startTime: '09:00', endTime: '10:00', status: 'FREE' },
  { id: 'slot-2', dateLabel: 'Lunes 30 Nov', startTime: '11:00', endTime: '12:00', status: 'RESERVED' },
  { id: 'slot-3', dateLabel: 'Martes 01 Dic', startTime: '15:00', endTime: '16:00', status: 'FREE' },
];

export const SchedulesFeature: React.FC = () => {
  const [slots] = useState<TimeSlotItem[]>(INITIAL_SLOTS);

  return (
    <section className="space-y-6">
      <header className="space-y-1">
        <span className="font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#6366F1]">
          Disponibilidad
        </span>
        <h2 className="font-display text-[28px] font-bold tracking-[-0.02em] leading-[1.2] text-[#0B1220]">
          Agenda y Franjas Horarias
        </h2>
        <p className="font-sans text-[16px] leading-[1.5] text-[#0B1220]/75">
          Control estricto anti-solapamiento (RN-09) y bloqueo exclusivo al confirmar (RN-10, RN-12).
        </p>
      </header>

      <div className="space-y-3">
        {slots.map((slot) => (
          <div
            key={slot.id}
            className="flex items-center justify-between rounded-2xl border border-[#0B1220]/10 bg-[#FFFFFF] px-5 py-4"
          >
            <div>
              <p className="font-display font-bold text-[#0B1220]">{slot.dateLabel}</p>
              <p className="font-sans text-sm text-[#0B1220]/65">
                {slot.startTime} — {slot.endTime}
              </p>
            </div>
            <span
              className={`rounded-full px-3.5 py-1 font-sans text-[12px] font-bold uppercase tracking-[0.14em] ${
                slot.status === 'FREE'
                  ? 'bg-[#0D9488]/10 text-[#0D9488] border border-[#0D9488]/25'
                  : 'bg-[#6366F1]/10 text-[#6366F1]'
              }`}
            >
              {slot.status === 'FREE' ? 'Disponible' : 'Reservado'}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
