export function CoffeeMethodMoka({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Lid knob */}
      <circle
        cx="100"
        cy="28"
        r="6"
        stroke="#D4A574"
        strokeWidth="2.5"
        fill="#6F4E37"
        fillOpacity="0.3"
      />
      {/* Lid */}
      <path
        d="M78 38 L75 45 L125 45 L122 38"
        stroke="#D4A574"
        strokeWidth="2"
        fill="#6F4E37"
        fillOpacity="0.2"
      />
      <line x1="78" y1="38" x2="122" y2="38" stroke="#D4A574" strokeWidth="2" />

      {/* Upper chamber (collector) - faceted/octagonal shape */}
      <path
        d="M72 45 L68 55 L66 80 L68 100 L72 108 L128 108 L132 100 L134 80 L132 55 L128 45 Z"
        stroke="#D4A574"
        strokeWidth="2.5"
        strokeLinejoin="round"
        fill="#6F4E37"
        fillOpacity="0.12"
      />
      {/* Facets detail */}
      <line x1="72" y1="45" x2="72" y2="108" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.2" />
      <line x1="128" y1="45" x2="128" y2="108" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.2" />
      <line x1="85" y1="44" x2="82" y2="108" stroke="#D4A574" strokeWidth="0.8" strokeOpacity="0.15" />
      <line x1="115" y1="44" x2="118" y2="108" stroke="#D4A574" strokeWidth="0.8" strokeOpacity="0.15" />

      {/* Spout */}
      <path
        d="M66 65 C55 63 52 68 52 73 L55 78 C58 76 62 74 66 75"
        stroke="#D4A574"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Handle */}
      <path
        d="M134 55 C150 58 155 75 152 95 C149 110 142 115 134 108"
        stroke="#D4A574"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />

      {/* Waist/join line between chambers */}
      <rect
        x="68"
        y="108"
        width="64"
        height="8"
        stroke="#D4A574"
        strokeWidth="2"
        fill="#6F4E37"
        fillOpacity="0.25"
      />

      {/* Lower chamber (boiler) - wider octagonal */}
      <path
        d="M68 116 L62 125 L60 150 L62 168 L70 178 L130 178 L138 168 L140 150 L138 125 L132 116 Z"
        stroke="#D4A574"
        strokeWidth="2.5"
        strokeLinejoin="round"
        fill="#6F4E37"
        fillOpacity="0.15"
      />
      {/* Lower facets */}
      <line x1="68" y1="116" x2="70" y2="178" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.2" />
      <line x1="132" y1="116" x2="130" y2="178" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.2" />
      <line x1="82" y1="116" x2="80" y2="178" stroke="#D4A574" strokeWidth="0.8" strokeOpacity="0.15" />
      <line x1="118" y1="116" x2="120" y2="178" stroke="#D4A574" strokeWidth="0.8" strokeOpacity="0.15" />

      {/* Water level indication */}
      <path
        d="M65 155 C80 152 120 152 135 155"
        stroke="#D4A574"
        strokeWidth="1"
        strokeDasharray="3 2"
        strokeOpacity="0.3"
        fill="none"
      />

      {/* Safety valve on lower chamber */}
      <circle cx="62" cy="140" r="3" stroke="#D4A574" strokeWidth="1.5" fill="#6F4E37" fillOpacity="0.2" />

      {/* Steam from top */}
      <path
        d="M90 28 C88 18 92 12 90 5"
        stroke="#D4A574"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.35"
        fill="none"
      />
      <path
        d="M110 28 C112 18 108 12 110 5"
        stroke="#D4A574"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.3"
        fill="none"
      />
      <path
        d="M100 28 C100 20 100 15 100 8"
        stroke="#D4A574"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.25"
        fill="none"
      />

      {/* Flame under pot */}
      <path
        d="M85 188 C85 183 88 180 90 183 C92 186 88 188 90 192"
        stroke="#D4A574"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.4"
        fill="#D4A574"
        fillOpacity="0.1"
      />
      <path
        d="M100 186 C100 181 103 178 105 181 C107 184 103 186 105 190"
        stroke="#D4A574"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.4"
        fill="#D4A574"
        fillOpacity="0.1"
      />
      <path
        d="M115 188 C115 183 118 180 120 183 C122 186 118 188 120 192"
        stroke="#D4A574"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.4"
        fill="#D4A574"
        fillOpacity="0.1"
      />
    </svg>
  );
}
