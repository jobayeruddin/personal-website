"use client";

export function HeroScene() {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
      preserveAspectRatio="none"
      style={{ willChange: "transform" }}
      viewBox="0 0 1200 600"
    >
      <defs>
        <linearGradient id="skyGradient" x1="0%" x2="0%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#F1F4F2" />
          <stop offset="100%" stopColor="#E8EEED" />
        </linearGradient>
        <linearGradient id="ridge1Gradient" x1="0%" x2="0%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#CBD8D6" />
          <stop offset="100%" stopColor="#B8C9C7" />
        </linearGradient>
        <linearGradient id="ridge2Gradient" x1="0%" x2="0%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#A3BBC0" />
          <stop offset="100%" stopColor="#8FA9AD" />
        </linearGradient>
        <linearGradient id="waterGradient" x1="0%" x2="0%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#E0EBEA" />
          <stop offset="100%" stopColor="#D4E2E0" />
        </linearGradient>
      </defs>

      {/* Sky / mist background */}
      <rect fill="url(#skyGradient)" height="600" width="1200" />

      {/* Distant ridge (lightest) */}
      <path
        d="M-100 380
           Q 200 340 400 360
           Q 600 380 800 350
           Q 1000 320 1300 370
           L 1300 600
           L -100 600
           Z"
        fill="url(#ridge1Gradient)"
        opacity="0.6"
      />

      {/* Mid ridge */}
      <path
        d="M-100 440
           Q 150 390 350 420
           Q 550 450 750 410
           Q 950 370 1300 430
           L 1300 600
           L -100 600
           Z"
        fill="url(#ridge2Gradient)"
        opacity="0.5"
      />

      {/* Water lines (thin horizontal lines suggesting water surface) */}
      <g opacity="0.4" stroke="#A3BBC0" strokeWidth="1">
        <line className="water-line" x1="0" x2="1200" y1="480" y2="480" />
        <line className="water-line" x1="0" x2="1200" y1="500" y2="500" />
        <line className="water-line" x1="0" x2="1200" y1="525" y2="525" />
        <line className="water-line" x1="0" x2="1200" y1="555" y2="555" />
      </g>

      {/* Foreground ridge (darkest, most detailed) */}
      <path
        d="M-100 500
           Q 100 440 300 480
           Q 500 520 700 470
           Q 900 420 1100 490
           Q 1250 540 1300 500
           L 1300 600
           L -100 600
           Z"
        fill="#657B80"
        opacity="0.3"
      />

      {/* Subtle water reflection lines on the dark section transition */}
      <g
        className="deep-water-lines"
        opacity="0.15"
        stroke="#6FD0D6"
        strokeWidth="0.5"
      >
        <line x1="0" x2="1200" y1="580" y2="580" />
        <line x1="0" x2="1200" y1="590" y2="590" />
        <line x1="0" x2="1200" y1="600" y2="600" />
      </g>
    </svg>
  );
}
