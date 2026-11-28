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
      <header className="space-y-1">
        <span className="font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#6366F1]">
          Custodia y Cierre
        </span>
        <h2 className="font-display text-[28px] font-bold tracking-[-0.02em] leading-[1.2] text-[#0B1220]">
          Cierre de Sesión
        </h2>
        <p className="font-sans text-[16px] leading-[1.5] text-[#0B1220]/75">
          Validación del código de cierre exacto (RN-18) para liberar el pago retenido sin comisión (RN-19, RN-20).
        </p>
      </header>

      <div className="rounded-2xl border border-[#0B1220]/10 bg-[#FFFFFF] p-6 space-y-4">
        <div className="flex flex-wrap gap-3">
          <input
            type="text"
            placeholder="Código de cierre (ej. UCE-2026)"
            value={state.completionCodeInput}
            onChange={(e) => setState({ ...state, completionCodeInput: e.target.value })}
            className="flex-1 min-w-[220px] rounded-xl border border-[#0B1220]/20 bg-[#E6F4F8]/40 px-3.5 py-2.5 text-sm text-[#0B1220] focus:border-[#6366F1] focus:outline-none"
          />
          <button
            type="button"
            onClick={handleClose}
            className="rounded-xl bg-[#6366F1] px-5 py-2.5 text-sm font-bold text-[#FFFFFF] transition hover:bg-[#6366F1]/90"
          >
            Validar y cerrar tutoría
          </button>
        </div>

        <div className="flex flex-wrap gap-3 text-xs">
          <span
            className={`rounded-full px-3 py-1 font-sans text-[12px] font-bold uppercase tracking-[0.14em] ${
              state.paymentReleased
                ? 'bg-[#0D9488]/10 text-[#0D9488]'
                : 'bg-[#0B1220]/5 text-[#0B1220]/65'
            }`}
          >
            Pago: {state.paymentReleased ? 'RELEASED (0% comisión)' : 'HELD en custodia'}
          </span>
          <span
            className={`rounded-full px-3 py-1 font-sans text-[12px] font-bold uppercase tracking-[0.14em] ${
              state.reviewEnabled
                ? 'bg-[#38BDF8]/20 text-[#0B1220]'
                : 'bg-[#0B1220]/5 text-[#0B1220]/65'
            }`}
          >
            Reseña: {state.reviewEnabled ? 'Habilitada' : 'Bloqueada hasta cierre'}
          </span>
        </div>
      </div>
    </section>
  );
};
