export function CoffeeMethodEspresso({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Machine body */}
      <rect
        x="50"
        y="25"
        width="100"
        height="110"
        rx="8"
        stroke="#D4A574"
        strokeWidth="2.5"
        fill="#6F4E37"
        fillOpacity="0.12"
      />
      {/* Machine top */}
      <rect
        x="45"
        y="20"
        width="110"
        height="12"
        rx="4"
        stroke="#D4A574"
        strokeWidth="2"
        fill="#6F4E37"
        fillOpacity="0.2"
      />
      {/* Pressure gauge */}
      <circle
        cx="100"
        cy="50"
        r="14"
        stroke="#D4A574"
        strokeWidth="2"
        fill="#6F4E37"
        fillOpacity="0.1"
      />
      <circle cx="100" cy="50" r="10" stroke="#D4A574" strokeWidth="1" fill="none" />
      {/* Gauge needle */}
      <line x1="100" y1="50" x2="106" y2="43" stroke="#D4A574" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="100" cy="50" r="2" fill="#D4A574" fillOpacity="0.6" />
      {/* Gauge marks */}
      <path d="M92 40 L94 42" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.5" />
      <path d="M100 38 L100 41" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.5" />
      <path d="M108 40 L106 42" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.5" />

      {/* Buttons */}
      <circle cx="80" cy="78" r="5" stroke="#D4A574" strokeWidth="1.5" fill="#6F4E37" fillOpacity="0.2" />
      <circle cx="100" cy="78" r="5" stroke="#D4A574" strokeWidth="1.5" fill="#D4A574" fillOpacity="0.3" />
      <circle cx="120" cy="78" r="5" stroke="#D4A574" strokeWidth="1.5" fill="#6F4E37" fillOpacity="0.2" />

      {/* Portafilter group head */}
      <rect
        x="80"
        y="95"
        width="40"
        height="12"
        rx="3"
        stroke="#D4A574"
        strokeWidth="2"
        fill="#6F4E37"
        fillOpacity="0.25"
      />
      {/* Portafilter handle */}
      <path
        d="M85 107 L80 120 C78 125 82 128 86 128 L114 128 C118 128 122 125 120 120 L115 107"
        stroke="#D4A574"
        strokeWidth="2"
        strokeLinecap="round"
        fill="#6F4E37"
        fillOpacity="0.15"
      />
      {/* Handle grip */}
      <path
        d="M86 128 L75 140"
        stroke="#D4A574"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Drip tray */}
      <rect
        x="55"
        y="135"
        width="90"
        height="6"
        rx="2"
        stroke="#D4A574"
        strokeWidth="1.5"
        fill="#6F4E37"
        fillOpacity="0.15"
      />
      {/* Drip tray grid lines */}
      <line x1="70" y1="136" x2="70" y2="140" stroke="#D4A574" strokeWidth="0.8" strokeOpacity="0.3" />
      <line x1="85" y1="136" x2="85" y2="140" stroke="#D4A574" strokeWidth="0.8" strokeOpacity="0.3" />
      <line x1="100" y1="136" x2="100" y2="140" stroke="#D4A574" strokeWidth="0.8" strokeOpacity="0.3" />
      <line x1="115" y1="136" x2="115" y2="140" stroke="#D4A574" strokeWidth="0.8" strokeOpacity="0.3" />
      <line x1="130" y1="136" x2="130" y2="140" stroke="#D4A574" strokeWidth="0.8" strokeOpacity="0.3" />

      {/* Espresso cup */}
      <path
        d="M88 152 C88 148 90 146 95 145 L105 145 C110 146 112 148 112 152 L110 170 L90 170 Z"
        stroke="#D4A574"
        strokeWidth="2"
        strokeLinecap="round"
        fill="#6F4E37"
        fillOpacity="0.15"
      />
      {/* Cup handle */}
      <path
        d="M112 150 C118 152 120 158 117 163 C115 166 112 167 110 165"
        stroke="#D4A574"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Saucer */}
      <ellipse cx="100" cy="172" rx="28" ry="5" stroke="#D4A574" strokeWidth="1.5" fill="#6F4E37" fillOpacity="0.1" />

      {/* Espresso dripping into cup */}
      <line x1="96" y1="128" x2="96" y2="143" stroke="#D4A574" strokeWidth="1.5" strokeDasharray="2 2" strokeOpacity="0.5" />
      <line x1="104" y1="128" x2="104" y2="143" stroke="#D4A574" strokeWidth="1.5" strokeDasharray="2 2" strokeOpacity="0.5" />

      {/* Crema in cup */}
      <ellipse cx="100" cy="152" rx="9" ry="3" fill="#D4A574" fillOpacity="0.3" />

      {/* Steam from cup */}
      <path d="M95 142 C93 137 97 133 95 128" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.3" strokeLinecap="round" fill="none" />
      <path d="M105 142 C107 137 103 133 105 128" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.3" strokeLinecap="round" fill="none" />

      {/* Steam from machine top */}
      <path d="M70 20 C68 14 72 10 70 5" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.25" strokeLinecap="round" fill="none" />
      <path d="M130 20 C132 14 128 10 130 5" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.25" strokeLinecap="round" fill="none" />
    </svg>
  );
}
