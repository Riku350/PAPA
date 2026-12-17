import React from 'react';

export const WheatLogoIcon: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="64" height="64" rx="16" fill="#15803d" />
    <path d="M32 50V17" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    <path
      d="M32 41c-6.5-1-11.5-6-11.5-12.5 6 1 10.5 5.5 11.5 12.5z"
      fill="#dcfce7"
      stroke="#ffffff"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M32 41c6.5-1 11.5-6 11.5-12.5-6 1-10.5 5.5-11.5 12.5z"
      fill="#dcfce7"
      stroke="#ffffff"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M32 31.5c-5.5-1-9.5-5.5-9.5-11 5.2.8 8.8 4.8 9.5 11z"
      fill="#ffffff"
      stroke="#ffffff"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M32 31.5c5.5-1 9.5-5.5 9.5-11-5.2.8-8.8 4.8-9.5 11z"
      fill="#ffffff"
      stroke="#ffffff"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M32 22c-3.5-2.8-4.5-6.8-2-10.5 3.2 2.5 4.2 6.5 2 10.5z"
      fill="#fef08a"
      stroke="#fef08a"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M32 22c3.5-2.8 4.5-6.8 2-10.5-3.2 2.5-4.2 6.5-2 10.5z"
      fill="#fef08a"
      stroke="#fef08a"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M21 50h22" stroke="#dcfce7" strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.348.613 4.64 1.778 6.662L2.667 29.333l6.835-1.792A13.28 13.28 0 0016.004 29.333C23.368 29.333 29.333 23.36 29.333 16S23.368 2.667 16.004 2.667zm7.767 18.882c-.328.922-1.912 1.762-2.648 1.872-.674.1-1.528.143-2.467-.156-.569-.18-1.298-.42-2.235-.825-3.93-1.696-6.495-5.65-6.691-5.91-.195-.26-1.595-2.123-1.595-4.05 0-1.928 1.01-2.875 1.368-3.268.358-.393.782-.491 1.043-.491.26 0 .521.003.749.014.24.012.562-.091.88.672.326.784 1.107 2.707 1.205 2.903.098.196.163.425.033.685-.13.261-.195.425-.391.653-.195.229-.411.51-.587.685-.195.196-.398.409-.171.799.228.391 1.014 1.673 2.177 2.711 1.495 1.334 2.755 1.748 3.146 1.944.391.196.619.163.847-.098.228-.261.977-1.14 1.238-1.531.26-.391.521-.326.879-.196.358.131 2.279 1.075 2.67 1.271.391.196.651.294.749.457.098.163.098.946-.23 1.868z" />
  </svg>
);
