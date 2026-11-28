import React, { useState } from 'react';

export type TutoringModality = 'ONLINE' | 'IN_PERSON';

export interface TutoringServiceItem {
  id: string;
  subject: string;
  tutorName: string;
  description: string;
  modality: TutoringModality;
  durationMinutes: number;
  hourlyPriceUsd: number;
  available: boolean;
  hiddenByModeration: boolean;
}

export interface ServicesFeatureProps {
  onRequestTutoring?: (service: TutoringServiceItem) => void;
  onChatWithTutor?: (service: TutoringServiceItem) => void;
}

const INITIAL_SERVICES: TutoringServiceItem[] = [
  {
    id: 'srv-1',
    subject: 'Arquitectura de Software',
    tutorName: 'Carlos Mendoza · Ing. Software',
    description: 'Patrones DDD, Clean Architecture, Hexagonal y diagramación C4.',
    modality: 'ONLINE',
    durationMinutes: 60,
    hourlyPriceUsd: 8.0,
    available: true,
    hiddenByModeration: false,
  },
  {
    id: 'srv-2',
    subject: 'Cálculo Diferencial',
    tutorName: 'Valeria Torres · Ciencias Exactas',
    description: 'Tutoría solidaria de límites, continuidad y derivadas paso a paso.',
    modality: 'IN_PERSON',
    durationMinutes: 60,
    hourlyPriceUsd: 0.0,
    available: true,
    hiddenByModeration: false,
  },
];

export const ServicesFeature: React.FC<ServicesFeatureProps> = ({
  onRequestTutoring,
  onChatWithTutor,
}) => {
  const [services] = useState<TutoringServiceItem[]>(INITIAL_SERVICES);
  const [selectedNotice, setSelectedNotice] = useState<string | null>(null);
  const hourlyCapUsd = 15.0;

  const handleRequest = (srv: TutoringServiceItem) => {
    setSelectedNotice(`Solicitud iniciada para "${srv.subject}".`);
    onRequestTutoring?.(srv);
  };

  const handleChat = (srv: TutoringServiceItem) => {
    setSelectedNotice(`Abriendo chat con ${srv.tutorName}.`);
    onChatWithTutor?.(srv);
  };

  return (
    <section className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <span className="font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#6366F1]">
            Catálogo Académico UCE
          </span>
          <h2 className="font-display text-[28px] font-bold tracking-[-0.02em] leading-[1.2] text-[#0B1220]">
            Tutorías entre pares
          </h2>
          <p className="font-sans text-[16px] leading-[1.5] text-[#0B1220]/75">
            Servicios gratuitos ($0.00) o regulados por el tope máximo institucional (${hourlyCapUsd.toFixed(2)}/h).
          </p>
        </div>
      </header>

      {selectedNotice && (
        <div className="rounded-xl border border-[#0D9488]/30 bg-[#0D9488]/10 px-4 py-3 text-sm font-medium text-[#0D9488]">
          {selectedNotice}
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        {services.map((srv) => {
          const isPresencial = srv.modality === 'IN_PERSON';
          return (
            <article
              key={srv.id}
              className="rounded-2xl border border-[#0B1220]/10 bg-[#FFFFFF] p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 font-sans text-[12px] font-bold uppercase tracking-[0.14em] ${
                      isPresencial
                        ? 'bg-[#38BDF8] text-[#0B1220]'
                        : 'bg-[#6366F1] text-[#FFFFFF]'
                    }`}
                  >
                    {isPresencial ? 'Presencial' : 'Online'}
                  </span>

                  {srv.available && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0D9488]/25 bg-[#0D9488]/10 px-3 py-1 font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#0D9488]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
                      Disponible
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#0B1220]">
                    {srv.subject}
                  </h3>
                  <p className="font-sans text-xs font-medium text-[#0B1220]/60 mt-0.5">
                    {srv.tutorName} · {srv.durationMinutes} min
                  </p>
                </div>

                <p className="font-sans text-[16px] leading-[1.5] text-[#0B1220]/75">
                  {srv.description}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#0B1220]/10">
                <div className="flex items-baseline justify-between">
                  <span className="font-sans text-[12px] font-medium uppercase tracking-[0.14em] text-[#0B1220]/55">
                    Tarifa por sesión
                  </span>
                  <span className="font-display text-2xl font-bold tracking-[-0.02em] text-[#6366F1]">
                    {srv.hourlyPriceUsd === 0
                      ? 'Gratuita ($0.00)'
                      : `$${srv.hourlyPriceUsd.toFixed(2)} / hora`}
                  </span>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => handleRequest(srv)}
                    className="flex-1 min-w-[160px] rounded-xl bg-[#6366F1] px-4 py-2.5 font-sans text-sm font-bold text-[#FFFFFF] transition hover:bg-[#6366F1]/90"
                  >
                    Solicitar tutoría
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChat(srv)}
                    className="flex-1 min-w-[160px] rounded-xl border-2 border-[#6366F1] bg-[#FFFFFF] px-4 py-2.5 font-sans text-sm font-bold text-[#6366F1] transition hover:bg-[#E6F4F8]"
                  >
                    Chatear con el tutor
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
