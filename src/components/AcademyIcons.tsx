import React from 'react';

const ACADEMY_SEAL_PATH =
  'M368.744 0.056734C409.51 0.675675 447.963 4.05603 488.53 7.42688C531.94 11.0358 575.407 13.0831 618.827 17.2443C636.409 18.9297 653.973 21.5007 671.612 22.8243C705.288 52.6286 743.39 79.843 775.872 110.79C786.564 120.979 796.146 132.71 807.084 142.708C813.406 148.488 828.6 158.648 832.922 164.162C836.666 168.951 842.931 186.948 846.409 193.947C854.817 210.849 864.873 226.932 873.451 243.624C896.739 288.902 918.453 335.151 939.703 381.467C941.125 384.562 947.153 397.102 947.485 399.331C948.348 405.044 947.229 422.984 946.926 429.725C944.926 473.965 944.604 518.062 942.168 562.35C941.817 568.749 943.125 578.757 942.054 584.318C941.03 589.64 929.732 608.466 926.671 615.226C916.539 637.565 906.065 659.619 895.857 681.91C882.417 711.248 871.403 741.747 855.053 769.676C843.859 778.674 830.723 784.854 819.027 792.996C767.493 828.856 721.135 873.134 669.422 908.871C653.641 919.783 634.153 929.372 617.737 940.113C614.723 942.084 603.16 951.987 600.866 952.206C598.847 952.397 594.667 951.006 592.43 951.025C548.774 951.359 511.799 941.903 469.317 936.971C431.603 932.591 393.453 930.077 355.919 923.992C333.949 920.44 311.855 914.041 289.705 911.27C272.663 909.137 255.194 910.128 238.276 906.148C189.245 862.669 144.109 814.944 101.552 764.839C99.0687 761.915 97.2678 757.792 94.6328 754.726C84.2731 742.681 70.0841 732.387 59.7813 720.389C52.6821 712.124 46.4644 668.436 43.7157 655.191C28.5031 581.908 16.9492 507.264 4.18198 433.591C1.36694 417.365 -3.19219 413.499 3.36675 397.017C19.0059 357.728 33.1189 317.507 48.3694 277.951C59.2694 249.69 70.1032 221.39 81.4107 193.3C138.081 142.451 201.604 99.63 266.246 60.0368L352.536 0.0281397C357.929 0.0852726 363.36 -0.0575598 368.753 0.0281397L368.744 0.056734Z';

const INK = '#141413';

/** Organic cut-paper polygon silhouette used for both hero seal and card emblems. */
export const AcademySeal: React.FC<{ className?: string; style?: React.CSSProperties }> = ({
  className = '',
  style,
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 947.805 952.224"
    fill="currentColor"
    className={className}
    style={style}
  >
    <path d={ACADEMY_SEAL_PATH} transform="rotate(180 473.9025 476.112)" />
  </svg>
);

const SketchCanvas: React.FC<{ className?: string; children: React.ReactNode }> = ({
  className = 'relative w-10 h-10',
  children,
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 500 500"
    fill="none"
    className={className}
  >
    {children}
  </svg>
);

/** Hand-drawn code & hardware showcase window with botanical green canvas fill. */
export const SketchPortfolioIcon: React.FC<{ className?: string }> = ({ className }) => (
  <SketchCanvas className={className}>
    {/* Top window header strip in paper fill */}
    <path
      d="M114 148 Q250 142 386 147 L385 196 Q250 192 115 197 Z"
      fill="var(--swatch-seal, #eef5ef)"
    />
    {/* Green code viewport body */}
    <path
      d="M115 197 Q250 192 385 196 L383 348 Q250 356 117 349 Z"
      fill="var(--seal-highlight)"
    />
    {/* Hand-inked outer browser frame */}
    <path
      d="M118 148 Q250 141 382 147 Q388 148 388 156 Q389 250 385 344 Q385 352 377 353 Q250 360 123 353 Q115 352 115 344 Q112 250 115 156 Q115 148 118 148 Z"
      stroke={INK}
      strokeWidth="22"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Header divider & dots */}
    <path
      d="M115 197 Q250 191 386 196"
      stroke={INK}
      strokeWidth="20"
      strokeLinecap="round"
    />
    <circle cx="152" cy="172" r="9" fill={INK} />
    <circle cx="182" cy="171" r="9" fill={INK} />
    {/* Hand-inked </> glyph inside viewport */}
    <path
      d="M210 248 L173 275 L210 302"
      stroke={INK}
      strokeWidth="22"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M266 238 L234 312"
      stroke={INK}
      strokeWidth="21"
      strokeLinecap="round"
    />
    <path
      d="M292 248 L329 275 L292 302"
      stroke={INK}
      strokeWidth="22"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </SketchCanvas>
);

/** Hand-drawn modular Build X emblem with green overlapping spark node. */
export const SketchBuildXIcon: React.FC<{ className?: string }> = ({ className }) => (
  <SketchCanvas className={className}>
    {/* Main sculptural X ribbons */}
    <path
      d="M132 146 Q150 130 176 146 L252 222 L322 148 Q346 132 368 150 Q384 172 364 196 L288 266 L360 342 Q374 364 352 382 Q330 392 308 372 L248 302 L176 374 Q152 390 132 370 Q118 348 136 326 L208 262 L134 188 Q118 166 132 146 Z"
      fill="var(--swatch-seal, #e9f0ee)"
      stroke={INK}
      strokeWidth="22"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Botanical green overlapping builder spark coin */}
    <circle
      cx="346"
      cy="332"
      r="74"
      fill="var(--seal-highlight)"
      stroke={INK}
      strokeWidth="22"
    />
    {/* Crisp plus / spark inside green coin */}
    <path
      d="M346 296 Q344 332 346 368 M310 332 Q346 330 382 332"
      stroke={INK}
      strokeWidth="21"
      strokeLinecap="round"
    />
  </SketchCanvas>
);
