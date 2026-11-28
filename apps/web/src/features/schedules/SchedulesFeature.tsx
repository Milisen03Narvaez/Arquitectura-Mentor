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
      <header>
        <h2 className="text-2xl font-bold text-white">Agenda y Franjas Horarias (schedules)</h2>
        <p className="text-sm text-slate-400">
          Control estricto anti-solapamiento (RN-09) y bloqueo exclusivo al confirmar (RN-10, RN-12).
        </p>
      </header>

      <div className="space-y-3">
        {slots.map((slot) => (
          <div
            key={slot.id}
            className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/60 px-5 py-4"
          >
            <div>
              <p className="font-medium text-white">{slot.dateLabel}</p>
              <p className="text-xs text-slate-400">
                {slot.startTime} — {slot.endTime}
              </p>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                slot.status === 'FREE'
                  ? 'bg-[#2DD4BF]/15 text-[#2DD4BF]'
                  : 'bg-amber-500/15 text-amber-300'
              }`}
            >
              {slot.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
