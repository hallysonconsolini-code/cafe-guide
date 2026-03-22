export function CoffeeMethodFrenchPress({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Plunger knob */}
      <circle
        cx="100"
        cy="22"
        r="8"
        stroke="#D4A574"
        strokeWidth="2.5"
        fill="#6F4E37"
        fillOpacity="0.25"
      />
      {/* Plunger rod */}
      <line
        x1="100"
        y1="30"
        x2="100"
        y2="85"
        stroke="#D4A574"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Plunger filter disc */}
      <ellipse
        cx="100"
        cy="88"
        rx="30"
        ry="4"
        stroke="#D4A574"
        strokeWidth="2"
        fill="#6F4E37"
        fillOpacity="0.3"
      />
      {/* Filter mesh lines */}
      <line x1="75" y1="88" x2="125" y2="88" stroke="#D4A574" strokeWidth="0.8" strokeOpacity="0.3" />
      <line x1="78" y1="86" x2="122" y2="86" stroke="#D4A574" strokeWidth="0.5" strokeOpacity="0.2" />
      <line x1="78" y1="90" x2="122" y2="90" stroke="#D4A574" strokeWidth="0.5" strokeOpacity="0.2" />

      {/* Glass beaker */}
      <rect
        x="65"
        y="50"
        width="70"
        height="120"
        rx="3"
        stroke="#D4A574"
        strokeWidth="2.5"
        fill="#6F4E37"
        fillOpacity="0.08"
      />
      {/* Beaker rim */}
      <rect
        x="62"
        y="48"
        width="76"
        height="8"
        rx="3"
        stroke="#D4A574"
        strokeWidth="2"
        fill="#6F4E37"
        fillOpacity="0.15"
      />
      {/* Spout */}
      <path
        d="M135 50 C140 50 142 52 142 55 L140 58 L135 56"
        stroke="#D4A574"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Metal frame */}
      <line x1="62" y1="55" x2="62" y2="172" stroke="#D4A574" strokeWidth="2" strokeOpacity="0.4" />
      <line x1="138" y1="55" x2="138" y2="172" stroke="#D4A574" strokeWidth="2" strokeOpacity="0.4" />
      {/* Frame handle */}
      <path
        d="M138 70 C155 72 158 90 155 110 C152 125 145 130 138 128"
        stroke="#D4A574"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Coffee in beaker (below plunger) */}
      <rect
        x="68"
        y="92"
        width="64"
        height="76"
        fill="#6F4E37"
        fillOpacity="0.25"
      />
      {/* Coffee grounds settled at bottom */}
      <rect
        x="68"
        y="150"
        width="64"
        height="18"
        fill="#6F4E37"
        fillOpacity="0.15"
      />
      {/* Grounds texture */}
      <circle cx="80" cy="158" r="1.5" fill="#D4A574" fillOpacity="0.2" />
      <circle cx="90" cy="155" r="1" fill="#D4A574" fillOpacity="0.2" />
      <circle cx="100" cy="160" r="1.5" fill="#D4A574" fillOpacity="0.15" />
      <circle cx="110" cy="156" r="1" fill="#D4A574" fillOpacity="0.2" />
      <circle cx="120" cy="159" r="1.5" fill="#D4A574" fillOpacity="0.15" />

      {/* Base */}
      <ellipse
        cx="100"
        cy="172"
        rx="40"
        ry="6"
        stroke="#D4A574"
        strokeWidth="2"
        fill="#6F4E37"
        fillOpacity="0.15"
      />
      <ellipse
        cx="100"
        cy="176"
        rx="42"
        ry="5"
        stroke="#D4A574"
        strokeWidth="2"
        fill="#6F4E37"
        fillOpacity="0.1"
      />

      {/* Steam */}
      <path
        d="M85 48 C83 40 87 35 85 28"
        stroke="#D4A574"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.35"
        fill="none"
      />
      <path
        d="M115 48 C117 40 113 35 115 28"
        stroke="#D4A574"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.3"
        fill="none"
      />
    </svg>
  );
}
