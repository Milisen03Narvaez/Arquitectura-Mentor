import React, { useState } from 'react';

export type ReportStatus = 'OPEN' | 'RESOLVED' | 'DISMISSED';

export interface ModerationReport {
  id: string;
  targetType: 'SERVICE' | 'REVIEW' | 'USER';
  reason: string;
  status: ReportStatus;
  decisionNote?: string;
}

export const AdminFeature: React.FC = () => {
  const [hourlyCap, setHourlyCap] = useState<number>(15.0);
  const [reports, setReports] = useState<ModerationReport[]>([
    {
      id: 'rep-01',
      targetType: 'SERVICE',
      reason: 'Tarifa fuera de normativa institucional',
      status: 'OPEN',
    },
  ]);

  const resolveReport = (id: string) => {
    setReports((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, status: 'RESOLVED', decisionNote: 'Servicio ocultado por moderación (RN-22)' }
          : r
      )
    );
  };

  return (
    <section className="space-y-6">
      <header className="space-y-1">
        <span className="font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#6366F1]">
          Gobernanza UCE
        </span>
        <h2 className="font-display text-[28px] font-bold tracking-[-0.02em] leading-[1.2] text-[#0B1220]">
          Panel Administrativo
        </h2>
        <p className="font-sans text-[16px] leading-[1.5] text-[#0B1220]/75">
          Gobierno del tope por hora (RN-08), ocultamiento de servicios (RN-22) y resolución de reportes (RN-23).
        </p>
      </header>

      <div className="rounded-2xl border border-[#0B1220]/10 bg-[#FFFFFF] p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display font-bold text-[#0B1220]">
            Tope máximo por hora (HourlyCap)
          </h3>
          <p className="font-sans text-xs text-[#0B1220]/65">
            Editable únicamente por un Administrador
          </p>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={1}
            step={0.5}
            value={hourlyCap}
            onChange={(e) => setHourlyCap(Number(e.target.value))}
            className="w-24 rounded-xl border border-[#0B1220]/20 bg-[#E6F4F8]/40 px-3 py-1.5 text-sm font-semibold text-[#0B1220]"
          />
          <span className="font-sans text-xs font-bold text-[#6366F1]">USD / h</span>
        </div>
      </div>

      <div className="space-y-3">
        {reports.map((rep) => (
          <div
            key={rep.id}
            className="rounded-2xl border border-[#0B1220]/10 bg-[#FFFFFF] p-5 flex flex-wrap items-center justify-between gap-4"
          >
            <div>
              <p className="font-display font-bold text-[#0B1220]">
                {rep.id} · {rep.targetType}
              </p>
              <p className="font-sans text-sm text-[#0B1220]/70">{rep.reason}</p>
              {rep.decisionNote && (
                <p className="font-sans text-xs font-medium text-[#0D9488] mt-1">
                  {rep.decisionNote}
                </p>
              )}
            </div>
            {rep.status === 'OPEN' ? (
              <button
                type="button"
                onClick={() => resolveReport(rep.id)}
                className="rounded-xl border-2 border-[#6366F1] bg-[#FFFFFF] px-4 py-1.5 text-xs font-bold text-[#6366F1] transition hover:bg-[#E6F4F8]"
              >
                Resolver reporte
              </button>
            ) : (
              <span className="rounded-full bg-[#0D9488]/10 border border-[#0D9488]/25 px-3 py-1 font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#0D9488]">
                {rep.status}
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
