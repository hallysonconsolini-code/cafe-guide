export function CoffeeTimer({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Stopwatch body */}
      <circle
        cx="100"
        cy="110"
        r="60"
        stroke="#D4A574"
        strokeWidth="2.5"
        fill="#6F4E37"
        fillOpacity="0.1"
      />
      {/* Inner ring */}
      <circle
        cx="100"
        cy="110"
        r="52"
        stroke="#D4A574"
        strokeWidth="1.5"
        strokeOpacity="0.3"
        fill="none"
      />

      {/* Top crown/button */}
      <rect
        x="94"
        y="38"
        width="12"
        height="14"
        rx="3"
        stroke="#D4A574"
        strokeWidth="2.5"
        fill="#6F4E37"
        fillOpacity="0.25"
      />
      {/* Crown ring */}
      <rect
        x="92"
        y="44"
        width="16"
        height="4"
        rx="2"
        stroke="#D4A574"
        strokeWidth="1.5"
        fill="#6F4E37"
        fillOpacity="0.15"
      />

      {/* Side button */}
      <rect
        x="152"
        y="72"
        width="14"
        height="8"
        rx="3"
        stroke="#D4A574"
        strokeWidth="2"
        fill="#6F4E37"
        fillOpacity="0.2"
        transform="rotate(30 152 72)"
      />

      {/* Hour markers */}
      {/* 12 */}
      <line x1="100" y1="58" x2="100" y2="66" stroke="#D4A574" strokeWidth="2" />
      {/* 3 */}
      <line x1="152" y1="110" x2="144" y2="110" stroke="#D4A574" strokeWidth="2" />
      {/* 6 */}
      <line x1="100" y1="162" x2="100" y2="154" stroke="#D4A574" strokeWidth="2" />
      {/* 9 */}
      <line x1="48" y1="110" x2="56" y2="110" stroke="#D4A574" strokeWidth="2" />
      {/* Minor markers */}
      <line x1="126" y1="65" x2="122" y2="70" stroke="#D4A574" strokeWidth="1.5" strokeOpacity="0.5" />
      <line x1="145" y1="85" x2="140" y2="88" stroke="#D4A574" strokeWidth="1.5" strokeOpacity="0.5" />
      <line x1="145" y1="135" x2="140" y2="132" stroke="#D4A574" strokeWidth="1.5" strokeOpacity="0.5" />
      <line x1="126" y1="155" x2="122" y2="150" stroke="#D4A574" strokeWidth="1.5" strokeOpacity="0.5" />
      <line x1="74" y1="155" x2="78" y2="150" stroke="#D4A574" strokeWidth="1.5" strokeOpacity="0.5" />
      <line x1="55" y1="135" x2="60" y2="132" stroke="#D4A574" strokeWidth="1.5" strokeOpacity="0.5" />
      <line x1="55" y1="85" x2="60" y2="88" stroke="#D4A574" strokeWidth="1.5" strokeOpacity="0.5" />
      <line x1="74" y1="65" x2="78" y2="70" stroke="#D4A574" strokeWidth="1.5" strokeOpacity="0.5" />

      {/* Minute hand */}
      <line
        x1="100"
        y1="110"
        x2="100"
        y2="70"
        stroke="#D4A574"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Second hand */}
      <line
        x1="100"
        y1="110"
        x2="130"
        y2="95"
        stroke="#D4A574"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
      {/* Center dot */}
      <circle cx="100" cy="110" r="3" fill="#D4A574" />

      {/* Steam rising from stopwatch (coffee touch) */}
      <path
        d="M80 40 C78 30 82 24 80 16"
        stroke="#D4A574"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.35"
        fill="none"
      />
      <path
        d="M120 40 C122 30 118 24 120 16"
        stroke="#D4A574"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.3"
        fill="none"
      />
      <path
        d="M100 38 C100 30 100 25 100 18"
        stroke="#D4A574"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.25"
        fill="none"
      />

      {/* Small coffee bean inside the watch face */}
      <g transform="translate(100, 135) rotate(0)">
        <ellipse rx="7" ry="5" stroke="#D4A574" strokeWidth="1.5" fill="#6F4E37" fillOpacity="0.2" />
        <path d="M0 -5 C-1.5 -2 -1.5 2 0 5" stroke="#D4A574" strokeWidth="1" fill="none" />
      </g>
    </svg>
  );
}
