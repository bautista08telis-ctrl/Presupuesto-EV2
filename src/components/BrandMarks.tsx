import React from 'react';

interface BrandProps {
  className?: string;
}

/** Official geometric JMEV diamond emblem matching the spec sheet */
export const JmevEmblem: React.FC<BrandProps> = ({ className = 'h-7 w-auto' }) => (
  <svg
    viewBox="0 0 112 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="JMEV"
  >
    {/* Geometric three-bar diamond mark */}
    <path
      d="M14.5 2L5 17.5L8.4 20.6L17.9 5.1L14.5 2Z"
      fill="currentColor"
    />
    <path
      d="M21 7.2L10.3 24.4L13.7 27.6L24.4 10.4L21 7.2Z"
      fill="currentColor"
    />
    <path
      d="M27.3 13.8L16.5 31.2L19.9 34L30.8 16.9L27.3 13.8Z"
      fill="currentColor"
    />
    {/* Crisp wide JMEV wordmark */}
    <text
      x="39"
      y="24"
      fill="currentColor"
      fontFamily="Archivo, sans-serif"
      fontWeight="800"
      fontSize="17"
      letterSpacing="0.18em"
    >
      JMEV
    </text>
  </svg>
);

/** Faithful geometric Santa Rosa mark matching the official spec sheet footer */
export const SantaRosaMark: React.FC<BrandProps> = ({ className = 'h-6 w-auto' }) => (
  <div className={`inline-flex items-center gap-3 ${className}`}>
    <span className="hud-label opacity-65">RESPALDA:</span>
    <span className="inline-flex items-center gap-2">
      <svg
        viewBox="0 0 42 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-auto"
        aria-hidden="true"
      >
        <path
          d="M2 5.5H20L17.5 9.5H6.5V11H18.5L15.5 16.5H2L4.5 12.5H13.5V11H2V5.5Z"
          fill="currentColor"
        />
        <path
          d="M22.5 5.5H38.5L36.5 11.5H31.5L38 19.5H32.5L26.5 12H25.5V16.5H21L22.5 5.5ZM26.2 8.5L25.8 9.8H33.5L34 8.5H26.2Z"
          fill="currentColor"
        />
      </svg>
      <span className="font-display-wide text-sm tracking-[0.22em] uppercase">
        SANTA ROSA
      </span>
    </span>
  </div>
);
