import React from 'react';

const PROJECT_LOGO_ASSETS: Record<string, { src: string; alt: string }> = {
  'hw-krishimitra': { src: '/logos/krishimitra.svg', alt: 'Krishi Mitra logo' },
  'hw-emo': { src: '/logos/emo.svg', alt: 'EMO robot logo' },
  'hw-smartcar': { src: '/logos/smartcar.png', alt: 'SmartCar logo' },
  'hw-smartpark': { src: '/logos/smartpark.svg', alt: 'SmartPark AI logo' },
  agyp: { src: '/logos/agyp.svg', alt: 'agyp logo' },
  cryptocompanion: { src: '/logos/cryptocompanion.svg', alt: 'CryptoCompanion logo' },
  filo: { src: '/logos/filo-dark.webp', alt: 'Filo app icon' },
  wagr: { src: '/logos/wagr.svg', alt: 'Wagr logo' },
  buildx: { src: '/logos/buildx.svg', alt: 'Build X logo' },
  'four-years': { src: '/logos/four-years.png', alt: '4+ years icon' },
};

export const ProjectLogo: React.FC<{ id: string; className?: string }> = ({
  id,
  className = 'w-full h-full',
}) => {
  const asset = PROJECT_LOGO_ASSETS[id];
  if (!asset) return null;

  return (
    <img
      src={asset.src}
      alt={asset.alt}
      loading="lazy"
      decoding="async"
      className={`${className} object-contain p-1 select-none`}
    />
  );
};
