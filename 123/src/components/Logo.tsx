import { useState } from 'react';

interface LogoProps {
  className?: string;
}

const OFFICIAL_LOGO_PATH = '/assets/aistudio/logo__1__d07c5ae7.png';

export function HimalayanLogoMark({ className = 'w-9 h-9' }: LogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <circle cx="20" cy="20" r="19" fill="#0F172A" stroke="#CBD5E1" strokeWidth="1.5" />
        <path
          d="M8 27L16 14L21 22L25.5 15.5L32 27H8Z"
          stroke="#F8FAFC"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <img
      src={OFFICIAL_LOGO_PATH}
      alt="Himalyan Computer Institute Official Logo"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`${className} rounded-full object-cover bg-white`}
    />
  );
}
