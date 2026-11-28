import React, { useState } from 'react';

export type TutoringModality = 'ONLINE' | 'IN_PERSON';

export interface TutoringServiceItem {
  id: string;
  subject: string;
  description: string;
  modality: TutoringModality;
  durationMinutes: number;
  hourlyPriceUsd: number;
  hiddenByModeration: boolean;
}

const INITIAL_SERVICES: TutoringServiceItem[] = [
  {
    id: 'srv-1',
    subject: 'Arquitectura de Software',
    description: 'Patrones DDD, Clean Architecture y diagramación C4.',
    modality: 'ONLINE',
    durationMinutes: 60,
    hourlyPriceUsd: 8.0,
    hiddenByModeration: false,
  },
  {
    id: 'srv-2',
    subject: 'Cálculo Diferencial',
    description: 'Tutoría solidaria de límites y derivadas.',
    modality: 'IN_PERSON',
    durationMinutes: 60,
    hourlyPriceUsd: 0.0,
    hiddenByModeration: false,
  },
];

export const ServicesFeature: React.FC = () => {
  const [services] = useState<TutoringServiceItem[]>(INITIAL_SERVICES);
  const hourlyCapUsd = 15.0;

  return (
    <section className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-2xl font-bold text-white">Catálogo de Tutorías (services)</h2>
          <p className="text-sm text-slate-400">
            Servicios gratuitos ($0.00) o regulados por el tope máximo institucional (${hourlyCapUsd.toFixed(2)}/h).
          </p>
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {services.map((srv) => (
          <article
            key={srv.id}
            className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 space-y-2"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-white">{srv.subject}</h3>
              <span className="rounded-md bg-[#6366F1]/20 px-2 py-0.5 text-xs text-[#38BDF8]">
                {srv.modality}
              </span>
            </div>
            <p className="text-sm text-slate-400">{srv.description}</p>
            <div className="flex items-center justify-between pt-2 text-xs text-slate-300">
              <span>Duración: {srv.durationMinutes} min</span>
              <span className="font-semibold text-[#2DD4BF]">
                {srv.hourlyPriceUsd === 0 ? 'Gratuita ($0.00)' : `$${srv.hourlyPriceUsd.toFixed(2)} / hora`}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
