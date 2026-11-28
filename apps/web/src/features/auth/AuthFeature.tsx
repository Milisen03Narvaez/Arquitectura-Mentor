import React, { useState } from 'react';

export type UserRole = 'STUDENT' | 'TUTOR';

export interface InstitutionalAccountState {
  email: string;
  verified: boolean;
  roles: UserRole[];
}

export const AuthFeature: React.FC = () => {
  const [account, setAccount] = useState<InstitutionalAccountState>({
    email: 'estudiante@uce.edu.ec',
    verified: false,
    roles: ['STUDENT', 'TUTOR'],
  });

  const isUceEmail = account.email.trim().toLowerCase().endsWith('@uce.edu.ec');

  return (
    <section className="space-y-6">
      <header className="space-y-1">
        <span className="font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#6366F1]">
          Identidad Institucional
        </span>
        <h2 className="font-display text-[28px] font-bold tracking-[-0.02em] leading-[1.2] text-[#0B1220]">
          Acceso exclusivo @uce.edu.ec
        </h2>
        <p className="font-sans text-[16px] leading-[1.5] text-[#0B1220]/75">
          Registro exclusivo con correo institucional, verificación obligatoria y rol dual Estudiante/Tutor.
        </p>
      </header>

      <div className="rounded-2xl border border-[#0B1220]/10 bg-[#FFFFFF] p-6 space-y-5">
        <label className="block space-y-1.5">
          <span className="font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#0B1220]/70">
            Correo institucional
          </span>
          <input
            type="email"
            value={account.email}
            onChange={(e) => setAccount({ ...account, email: e.target.value })}
            className="w-full rounded-xl border border-[#0B1220]/20 bg-[#E6F4F8]/50 px-3.5 py-2.5 font-sans text-sm text-[#0B1220] focus:border-[#6366F1] focus:outline-none"
          />
        </label>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span
            className={`px-3 py-1 rounded-full font-sans text-[12px] font-bold uppercase tracking-[0.14em] ${
              isUceEmail
                ? 'bg-[#0D9488]/10 text-[#0D9488] border border-[#0D9488]/25'
                : 'bg-rose-500/10 text-rose-700 border border-rose-500/25'
            }`}
          >
            {isUceEmail ? 'Dominio @uce.edu.ec válido (RN-01)' : 'Requiere dominio @uce.edu.ec'}
          </span>
          <span
            className={`px-3 py-1 rounded-full font-sans text-[12px] font-bold uppercase tracking-[0.14em] ${
              account.verified
                ? 'bg-[#38BDF8]/20 text-[#0B1220]'
                : 'bg-[#6366F1]/10 text-[#6366F1]'
            }`}
          >
            {account.verified ? 'Cuenta verificada' : 'Pendiente de verificación (RN-02)'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => setAccount({ ...account, verified: true })}
            disabled={!isUceEmail || account.verified}
            className="rounded-xl bg-[#6366F1] px-5 py-2.5 font-sans text-sm font-bold text-[#FFFFFF] transition hover:bg-[#6366F1]/90 disabled:opacity-40"
          >
            Verificar cuenta
          </button>
          <span className="font-sans text-xs font-medium text-[#0B1220]/65">
            Roles activos: {account.roles.join(' + ')} (RN-04)
          </span>
        </div>
      </div>
    </section>
  );
};
