export function CoffeeMethodCoado({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* V60 dripper cone */}
      <path
        d="M60 55 L80 130 L120 130 L140 55"
        stroke="#D4A574"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#6F4E37"
        fillOpacity="0.15"
      />
      {/* Dripper rim */}
      <ellipse
        cx="100"
        cy="55"
        rx="42"
        ry="8"
        stroke="#D4A574"
        strokeWidth="2.5"
        fill="#6F4E37"
        fillOpacity="0.1"
      />
      {/* Ridges inside dripper */}
      <path d="M72 65 L85 120" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.4" />
      <path d="M80 60 L90 118" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.3" />
      <path d="M128 65 L115 120" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.4" />
      <path d="M120 60 L110 118" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.3" />
      {/* Coffee grounds in dripper */}
      <ellipse
        cx="100"
        cy="80"
        rx="28"
        ry="5"
        fill="#6F4E37"
        fillOpacity="0.35"
        stroke="#D4A574"
        strokeWidth="1"
        strokeDasharray="3 2"
      />
      {/* Drip hole at bottom */}
      <circle cx="100" cy="133" r="3" stroke="#D4A574" strokeWidth="1.5" fill="none" />
      {/* Coffee dripping */}
      <line x1="100" y1="136" x2="100" y2="148" stroke="#D4A574" strokeWidth="1.5" strokeDasharray="3 2" strokeOpacity="0.6" />
      <circle cx="100" cy="152" r="2" fill="#D4A574" fillOpacity="0.5" />
      <line x1="100" y1="155" x2="100" y2="162" stroke="#D4A574" strokeWidth="1.5" strokeDasharray="2 2" strokeOpacity="0.4" />

      {/* Server/carafe below */}
      <path
        d="M70 165 C70 155 75 150 85 148 L115 148 C125 150 130 155 130 165 L128 180 L72 180 Z"
        stroke="#D4A574"
        strokeWidth="2"
        strokeLinecap="round"
        fill="#6F4E37"
        fillOpacity="0.1"
      />
      {/* Server handle */}
      <path
        d="M130 155 C140 157 142 165 138 172 C135 177 130 178 128 175"
        stroke="#D4A574"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Coffee level in server */}
      <path
        d="M75 170 C80 168 120 168 125 170"
        stroke="#D4A574"
        strokeWidth="1"
        strokeOpacity="0.4"
        fill="#6F4E37"
        fillOpacity="0.2"
      />

      {/* Water being poured from top */}
      <path
        d="M95 20 C93 25 97 28 95 35 C93 42 100 45 100 48"
        stroke="#D4A574"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.5"
        fill="none"
      />
      <path
        d="M105 22 C107 27 103 32 105 38 C107 44 102 46 103 50"
        stroke="#D4A574"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.4"
        fill="none"
      />

      {/* Small kettle spout at top */}
      <path
        d="M80 15 C85 12 90 12 95 15 L95 22 C90 20 85 20 80 22 Z"
        stroke="#D4A574"
        strokeWidth="2"
        strokeLinecap="round"
        fill="#6F4E37"
        fillOpacity="0.2"
      />
      <path d="M75 12 L80 15" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
