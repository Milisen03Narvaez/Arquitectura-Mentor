import React, { useId } from 'react';

export interface MentorLogoProps {
  variant?: 'horizontal' | 'isotipo';
  theme?: 'dark' | 'light';
  showTagline?: boolean;
  className?: string;
}

/**
 * Logotipo oficial de Mentor UCE (Manual de Marca v1.0).
 * - Isotipo: dos figuras conectadas sobre un libro abierto (Tutor en Noche/Blanco,
 *   Estudiante en Degradado Cinta #38BDF8 -> #6366F1, libro abierto sólido).
 * - Zona de seguridad: padding equivalente a 2x el trazo de la M (p-2 / 8px).
 * - Tamaño mínimo: 24px (isotipo) y 96px de ancho (logotipo completo).
 * - Sin sombras ni efectos distorsionados.
 */
export const MentorLogo: React.FC<MentorLogoProps> = ({
  variant = 'horizontal',
  theme = 'dark',
  showTagline = true,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const gradId = `mentor-cinta-${uid}`;
  const primaryColor = theme === 'dark' ? '#FFFFFF' : '#0B1220';

  const isotipoSvg = (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={
        variant === 'isotipo'
          ? 'h-8 w-8 min-h-[24px] min-w-[24px] shrink-0'
          : 'h-10 w-10 min-h-[24px] min-w-[24px] shrink-0'
      }
      role="img"
      aria-label="Isotipo Mentor UCE"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
      </defs>

      {/* Figura Tutor (Noche #0B1220 o Blanco #FFFFFF según fondo) */}
      <circle cx="21" cy="17" r="5" fill={primaryColor} />
      <path
        d="M12 39C12 29.6 17.5 24.5 24 24.5C28.2 24.5 31.4 27 33.5 30.8"
        stroke={primaryColor}
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Figura Estudiante (Degradado Cinta #38BDF8 -> #6366F1) */}
      <circle cx="43" cy="19" r="4.5" fill={`url(#${gradId})`} />
      <path
        d="M52 39C52 30.2 46.8 25.5 40.5 25.5C36.4 25.5 33.4 27.6 31.2 31.2"
        stroke={`url(#${gradId})`}
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Conexión central entre Tutor y Estudiante */}
      <circle cx="32" cy="31" r="2.6" fill={`url(#${gradId})`} />

      {/* Libro abierto sólido */}
      <path
        d="M10 43.5C17.5 40.5 25.2 41.2 32 45C38.8 41.2 46.5 40.5 54 43.5V51.5C46.5 48.5 38.8 49.2 32 53C25.2 49.2 17.5 48.5 10 51.5V43.5Z"
        fill={primaryColor}
      />
    </svg>
  );

  if (variant === 'isotipo') {
    return (
      <span
        className={`inline-flex items-center justify-center p-2 min-w-[24px] min-h-[24px] select-none ${className}`}
      >
        {isotipoSvg}
      </span>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-3 p-2 min-w-[96px] select-none ${className}`}
    >
      {isotipoSvg}
      <div className="flex flex-col leading-none">
        <span
          className="font-display text-2xl font-bold tracking-[-0.02em]"
          style={{ color: primaryColor }}
        >
          Mentor
        </span>
        {showTagline && (
          <span
            className="mt-1 font-sans text-[11px] font-medium tracking-wide bg-clip-text text-transparent"
            style={{
              backgroundImage: 'linear-gradient(135deg, #38BDF8 0%, #6366F1 100%)',
            }}
          >
            Enseñar también es aprender
          </span>
        )}
      </div>
    </div>
  );
};
