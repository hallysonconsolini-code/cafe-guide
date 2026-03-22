export function CoffeeHero({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Giant coffee cup */}
      <ellipse
        cx="200"
        cy="310"
        rx="130"
        ry="18"
        stroke="#D4A574"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M70 310 C70 310 75 180 80 160 C85 140 100 130 120 125 L280 125 C300 130 315 140 320 160 C325 180 330 310 330 310"
        stroke="#D4A574"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#6F4E37"
        fillOpacity="0.15"
      />
      {/* Cup rim */}
      <ellipse
        cx="200"
        cy="125"
        rx="85"
        ry="14"
        stroke="#D4A574"
        strokeWidth="2.5"
        fill="#6F4E37"
        fillOpacity="0.25"
      />
      {/* Coffee liquid surface */}
      <ellipse
        cx="200"
        cy="145"
        rx="75"
        ry="10"
        fill="#6F4E37"
        fillOpacity="0.4"
        stroke="#D4A574"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      {/* Cup handle */}
      <path
        d="M330 180 C370 185 385 220 375 255 C365 285 340 290 330 270"
        stroke="#D4A574"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Saucer */}
      <ellipse
        cx="200"
        cy="325"
        rx="155"
        ry="20"
        stroke="#D4A574"
        strokeWidth="2.5"
        fill="#6F4E37"
        fillOpacity="0.1"
      />
      <ellipse
        cx="200"
        cy="330"
        rx="155"
        ry="18"
        stroke="#D4A574"
        strokeWidth="2"
        fill="none"
      />

      {/* Person sitting on rim of cup */}
      {/* Body/torso */}
      <path
        d="M185 120 C185 95 180 80 185 70 C190 60 195 58 200 58 C205 58 210 60 215 70 C220 80 215 95 215 120"
        stroke="#D4A574"
        strokeWidth="2"
        strokeLinecap="round"
        fill="#6F4E37"
        fillOpacity="0.2"
      />
      {/* Head */}
      <circle
        cx="200"
        cy="48"
        r="16"
        stroke="#D4A574"
        strokeWidth="2.5"
        fill="#6F4E37"
        fillOpacity="0.15"
      />
      {/* Hair */}
      <path
        d="M184 45 C184 33 190 28 200 28 C210 28 216 33 216 45 C216 38 212 35 200 35 C188 35 184 38 184 45"
        stroke="#D4A574"
        strokeWidth="2"
        fill="#6F4E37"
        fillOpacity="0.3"
      />
      {/* Eyes - simple dots */}
      <circle cx="194" cy="48" r="1.5" fill="#D4A574" />
      <circle cx="206" cy="48" r="1.5" fill="#D4A574" />
      {/* Smile */}
      <path
        d="M195 54 C198 57 202 57 205 54"
        stroke="#D4A574"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Left arm holding laptop */}
      <path
        d="M185 80 C170 85 155 90 150 95"
        stroke="#D4A574"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Right arm holding laptop */}
      <path
        d="M215 80 C230 85 245 90 250 95"
        stroke="#D4A574"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Laptop base */}
      <rect
        x="148"
        y="95"
        width="104"
        height="6"
        rx="2"
        stroke="#D4A574"
        strokeWidth="2"
        fill="#6F4E37"
        fillOpacity="0.3"
      />
      {/* Laptop screen */}
      <path
        d="M155 95 L160 65 L240 65 L245 95"
        stroke="#D4A574"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#6F4E37"
        fillOpacity="0.2"
      />
      {/* Screen content lines */}
      <line x1="170" y1="75" x2="220" y2="75" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.5" />
      <line x1="175" y1="80" x2="215" y2="80" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.4" />
      <line x1="172" y1="85" x2="225" y2="85" stroke="#D4A574" strokeWidth="1" strokeOpacity="0.3" />

      {/* Legs dangling into cup */}
      <path
        d="M190 120 C188 135 186 150 184 160"
        stroke="#D4A574"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M210 120 C212 135 214 150 216 160"
        stroke="#D4A574"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Shoes */}
      <path
        d="M184 160 C180 162 178 164 180 166"
        stroke="#D4A574"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M216 160 C220 162 222 164 220 166"
        stroke="#D4A574"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Steam rising */}
      <path
        d="M160 110 C155 95 165 85 160 70 C155 55 165 45 160 30"
        stroke="#D4A574"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.5"
        fill="none"
      />
      <path
        d="M240 108 C245 93 235 83 240 68 C245 53 235 43 240 28"
        stroke="#D4A574"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.4"
        fill="none"
      />
      <path
        d="M140 115 C135 102 142 95 138 80"
        stroke="#D4A574"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.3"
        fill="none"
      />
      <path
        d="M260 113 C265 100 258 93 262 78"
        stroke="#D4A574"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.3"
        fill="none"
      />

      {/* Floating coffee beans */}
      {/* Bean 1 - top left */}
      <g transform="translate(55, 60) rotate(-20)">
        <ellipse rx="10" ry="7" stroke="#D4A574" strokeWidth="2" fill="#6F4E37" fillOpacity="0.3" />
        <path d="M0 -7 C-2 -3 -2 3 0 7" stroke="#D4A574" strokeWidth="1.5" fill="none" />
      </g>
      {/* Bean 2 - top right */}
      <g transform="translate(340, 45) rotate(25)">
        <ellipse rx="9" ry="6" stroke="#D4A574" strokeWidth="2" fill="#6F4E37" fillOpacity="0.25" />
        <path d="M0 -6 C-2 -2 -2 2 0 6" stroke="#D4A574" strokeWidth="1.5" fill="none" />
      </g>
      {/* Bean 3 - left */}
      <g transform="translate(30, 180) rotate(45)">
        <ellipse rx="8" ry="5.5" stroke="#D4A574" strokeWidth="2" fill="#6F4E37" fillOpacity="0.2" />
        <path d="M0 -5.5 C-1.5 -2 -1.5 2 0 5.5" stroke="#D4A574" strokeWidth="1.5" fill="none" />
      </g>
      {/* Bean 4 - right */}
      <g transform="translate(370, 150) rotate(-35)">
        <ellipse rx="8" ry="5.5" stroke="#D4A574" strokeWidth="2" fill="#6F4E37" fillOpacity="0.2" />
        <path d="M0 -5.5 C-1.5 -2 -1.5 2 0 5.5" stroke="#D4A574" strokeWidth="1.5" fill="none" />
      </g>
      {/* Bean 5 - bottom left */}
      <g transform="translate(45, 360) rotate(10)">
        <ellipse rx="7" ry="5" stroke="#D4A574" strokeWidth="2" fill="#6F4E37" fillOpacity="0.2" />
        <path d="M0 -5 C-1.5 -2 -1.5 2 0 5" stroke="#D4A574" strokeWidth="1.5" fill="none" />
      </g>
      {/* Bean 6 - bottom right */}
      <g transform="translate(365, 370) rotate(-15)">
        <ellipse rx="7" ry="5" stroke="#D4A574" strokeWidth="2" fill="#6F4E37" fillOpacity="0.15" />
        <path d="M0 -5 C-1.5 -2 -1.5 2 0 5" stroke="#D4A574" strokeWidth="1.5" fill="none" />
      </g>

      {/* Small decorative stars/sparkles */}
      <g transform="translate(100, 25)" stroke="#D4A574" strokeWidth="1.5" strokeOpacity="0.4">
        <line x1="0" y1="-4" x2="0" y2="4" />
        <line x1="-4" y1="0" x2="4" y2="0" />
      </g>
      <g transform="translate(310, 90)" stroke="#D4A574" strokeWidth="1.5" strokeOpacity="0.3">
        <line x1="0" y1="-3" x2="0" y2="3" />
        <line x1="-3" y1="0" x2="3" y2="0" />
      </g>
      <g transform="translate(50, 280)" stroke="#D4A574" strokeWidth="1.5" strokeOpacity="0.3">
        <line x1="0" y1="-3" x2="0" y2="3" />
        <line x1="-3" y1="0" x2="3" y2="0" />
      </g>
    </svg>
  );
}
