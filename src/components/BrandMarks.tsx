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
    <path d="M14.5 2L5 17.5L8.4 20.6L17.9 5.1L14.5 2Z" fill="currentColor" />
    <path d="M21 7.2L10.3 24.4L13.7 27.6L24.4 10.4L21 7.2Z" fill="currentColor" />
    <path d="M27.3 13.8L16.5 31.2L19.9 34L30.8 16.9L27.3 13.8Z" fill="currentColor" />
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
