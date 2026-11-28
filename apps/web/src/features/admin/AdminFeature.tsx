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
        r.id === id ? { ...r, status: 'RESOLVED', decisionNote: 'Servicio ocultado por moderación (RN-22)' } : r
      )
    );
  };

  return (
    <section className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-white">Panel Administrativo (admin)</h2>
        <p className="text-sm text-slate-400">
          Gobierno del tope por hora (RN-08), ocultamiento de servicios (RN-22) y resolución de reportes (RN-23).
        </p>
      </header>

      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-semibold text-white">Tope máximo por hora (HourlyCap)</h3>
          <p className="text-xs text-slate-400">Editable únicamente por un Administrador</p>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={1}
            step={0.5}
            value={hourlyCap}
            onChange={(e) => setHourlyCap(Number(e.target.value))}
            className="w-24 rounded-lg border border-slate-700 bg-[#0B1220] px-3 py-1.5 text-sm text-white"
          />
          <span className="text-xs text-[#2DD4BF]">USD / h</span>
        </div>
      </div>

      <div className="space-y-3">
        {reports.map((rep) => (
          <div
            key={rep.id}
            className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 flex flex-wrap items-center justify-between gap-4"
          >
            <div>
              <p className="font-medium text-white">
                {rep.id} · {rep.targetType}
              </p>
              <p className="text-xs text-slate-400">{rep.reason}</p>
              {rep.decisionNote && (
                <p className="text-xs text-[#38BDF8] mt-1">{rep.decisionNote}</p>
              )}
            </div>
            {rep.status === 'OPEN' ? (
              <button
                type="button"
                onClick={() => resolveReport(rep.id)}
                className="rounded-lg bg-rose-500/20 border border-rose-500/40 px-3 py-1.5 text-xs font-semibold text-rose-300"
              >
                Resolver reporte
              </button>
            ) : (
              <span className="rounded-full bg-[#2DD4BF]/15 px-3 py-1 text-xs font-semibold text-[#2DD4BF]">
                {rep.status}
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
