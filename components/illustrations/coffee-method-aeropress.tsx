export function CoffeeMethodAeropress({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Plunger top cap */}
      <rect
        x="72"
        y="18"
        width="56"
        height="10"
        rx="4"
        stroke="#D4A574"
        strokeWidth="2.5"
        fill="#6F4E37"
        fillOpacity="0.25"
      />
      {/* Plunger rod/body */}
      <rect
        x="78"
        y="28"
        width="44"
        height="55"
        rx="2"
        stroke="#D4A574"
        strokeWidth="2"
        fill="#6F4E37"
        fillOpacity="0.1"
      />
      {/* Plunger rubber seal */}
      <rect
        x="76"
        y="80"
        width="48"
        height="6"
        rx="2"
        stroke="#D4A574"
        strokeWidth="2"
        fill="#6F4E37"
        fillOpacity="0.3"
      />

      {/* Chamber body */}
      <rect
        x="74"
        y="60"
        width="52"
        height="85"
        rx="2"
        stroke="#D4A574"
        strokeWidth="2.5"
        fill="#6F4E37"
        fillOpacity="0.08"
      />
      {/* Measurement lines on chamber */}
      <line x1="126" y1="80" x2="130" y2="80" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.4" />
      <line x1="126" y1="95" x2="132" y2="95" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.4" />
      <line x1="126" y1="110" x2="130" y2="110" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.4" />
      <line x1="126" y1="125" x2="132" y2="125" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.4" />
      {/* Number markers */}
      <text x="134" y="98" fill="#D4A574" fillOpacity="0.4" fontSize="8" fontFamily="serif">1</text>
      <text x="134" y="128" fill="#D4A574" fillOpacity="0.4" fontSize="8" fontFamily="serif">2</text>

      {/* Coffee inside chamber */}
      <rect
        x="77"
        y="86"
        width="46"
        height="56"
        fill="#6F4E37"
        fillOpacity="0.2"
      />

      {/* Filter cap at bottom */}
      <path
        d="M74 145 L74 150 C74 153 78 156 84 158 L116 158 C122 156 126 153 126 150 L126 145"
        stroke="#D4A574"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="#6F4E37"
        fillOpacity="0.2"
      />
      {/* Filter cap twist pattern */}
      <ellipse cx="100" cy="152" rx="24" ry="3" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.3" fill="none" />

      {/* Drip opening */}
      <circle cx="100" cy="160" r="4" stroke="#D4A574" strokeWidth="1.5" fill="none" />

      {/* Coffee dripping */}
      <line x1="100" y1="164" x2="100" y2="172" stroke="#D4A574" strokeWidth="1.5" strokeDasharray="2 2" strokeOpacity="0.5" />
      <circle cx="100" cy="175" r="1.5" fill="#D4A574" fillOpacity="0.4" />
      <line x1="100" y1="177" x2="100" y2="182" stroke="#D4A574" strokeWidth="1" strokeDasharray="2 2" strokeOpacity="0.3" />

      {/* Cup below */}
      <path
        d="M82 185 L84 195 L116 195 L118 185"
        stroke="#D4A574"
        strokeWidth="2"
        strokeLinecap="round"
        fill="#6F4E37"
        fillOpacity="0.1"
      />

      {/* Arrow showing push direction */}
      <path
        d="M55 35 L55 55"
        stroke="#D4A574"
        strokeWidth="1.5"
        strokeOpacity="0.4"
        strokeLinecap="round"
        markerEnd="url(#arrowhead)"
      />
      <defs>
        <marker
          id="arrowhead"
          markerWidth="6"
          markerHeight="4"
          refX="3"
          refY="2"
          orient="auto"
        >
          <polygon points="0 0, 6 2, 0 4" fill="#D4A574" fillOpacity="0.4" />
        </marker>
      </defs>

      {/* Steam */}
      <path
        d="M90 15 C88 8 92 4 90 -2"
        stroke="#D4A574"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.3"
        fill="none"
      />
      <path
        d="M110 15 C112 8 108 4 110 -2"
        stroke="#D4A574"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.25"
        fill="none"
      />
    </svg>
  );
}
