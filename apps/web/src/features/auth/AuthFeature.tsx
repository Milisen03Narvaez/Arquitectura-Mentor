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
      <header>
        <h2 className="text-2xl font-bold text-white">Identidad Institucional (auth)</h2>
        <p className="text-sm text-slate-400">
          Registro exclusivo con correo @uce.edu.ec, verificación obligatoria y rol dual Estudiante/Tutor.
        </p>
      </header>

      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
        <label className="block space-y-1">
          <span className="text-sm font-medium text-slate-300">Correo institucional</span>
          <input
            type="email"
            value={account.email}
            onChange={(e) => setAccount({ ...account, email: e.target.value })}
            className="w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3 py-2 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
          />
        </label>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span
            className={`px-2.5 py-1 rounded-full font-medium ${
              isUceEmail
                ? 'bg-[#2DD4BF]/15 text-[#2DD4BF]'
                : 'bg-rose-500/15 text-rose-400'
            }`}
          >
            {isUceEmail ? 'Dominio @uce.edu.ec válido (RN-01)' : 'Requiere dominio @uce.edu.ec'}
          </span>
          <span
            className={`px-2.5 py-1 rounded-full font-medium ${
              account.verified
                ? 'bg-[#38BDF8]/15 text-[#38BDF8]'
                : 'bg-amber-500/15 text-amber-300'
            }`}
          >
            {account.verified ? 'Cuenta verificada' : 'Pendiente de verificación (RN-02)'}
          </span>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setAccount({ ...account, verified: true })}
            disabled={!isUceEmail || account.verified}
            className="rounded-lg bg-[#38BDF8] px-4 py-2 text-sm font-semibold text-[#0B1220] disabled:opacity-40"
          >
            Verificar cuenta
          </button>
          <span className="text-xs text-slate-400">
            Roles activos: {account.roles.join(' + ')} (RN-04)
          </span>
        </div>
      </div>
    </section>
  );
};
