import React, { useState } from 'react';

export interface SessionClosureState {
  bookingId: string;
  completionCodeInput: string;
  paymentReleased: boolean;
  reviewEnabled: boolean;
}

export const SessionsFeature: React.FC = () => {
  const [state, setState] = useState<SessionClosureState>({
    bookingId: 'bkg-101',
    completionCodeInput: '',
    paymentReleased: false,
    reviewEnabled: false,
  });

  const handleClose = () => {
    if (state.completionCodeInput.trim() === 'UCE-2026') {
      setState({ ...state, paymentReleased: true, reviewEnabled: true });
    }
  };

  return (
    <section className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-white">Cierre de Sesión (sessions)</h2>
        <p className="text-sm text-slate-400">
          Validación del código de cierre exacto (RN-18) para liberar el pago retenido sin comisión (RN-19, RN-20).
        </p>
      </header>

      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
        <div className="flex flex-wrap gap-3">
          <input
            type="text"
            placeholder="Código de cierre (ej. UCE-2026)"
            value={state.completionCodeInput}
            onChange={(e) => setState({ ...state, completionCodeInput: e.target.value })}
            className="flex-1 min-w-[220px] rounded-lg border border-slate-700 bg-[#0B1220] px-3 py-2 text-sm text-white"
          />
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg bg-[#6366F1] px-4 py-2 text-sm font-semibold text-white hover:bg-[#6366F1]/90"
          >
            Validar y cerrar tutoría
          </button>
        </div>

        <div className="flex gap-4 text-xs">
          <span className={state.paymentReleased ? 'text-[#2DD4BF]' : 'text-slate-400'}>
            Pago: {state.paymentReleased ? 'RELEASED (0% comisión)' : 'HELD en custodia'}
          </span>
          <span className={state.reviewEnabled ? 'text-[#38BDF8]' : 'text-slate-400'}>
            Reseña: {state.reviewEnabled ? 'Habilitada' : 'Bloqueada hasta cierre'}
          </span>
        </div>
      </div>
    </section>
  );
};
