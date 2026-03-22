export function CoffeeBeans({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Bean 1 */}
      <g transform="translate(30, 30) rotate(-15)">
        <ellipse rx="12" ry="8" stroke="#D4A574" strokeWidth="2" fill="#6F4E37" fillOpacity="0.25" />
        <path d="M0 -8 C-2 -3 -2 3 0 8" stroke="#D4A574" strokeWidth="1.5" fill="none" />
      </g>
      {/* Bean 2 */}
      <g transform="translate(75, 25) rotate(20)">
        <ellipse rx="10" ry="7" stroke="#D4A574" strokeWidth="2" fill="#6F4E37" fillOpacity="0.2" />
        <path d="M0 -7 C-2 -3 -2 3 0 7" stroke="#D4A574" strokeWidth="1.5" fill="none" />
      </g>
      {/* Bean 3 */}
      <g transform="translate(120, 35) rotate(-30)">
        <ellipse rx="11" ry="7.5" stroke="#D4A574" strokeWidth="2" fill="#6F4E37" fillOpacity="0.3" />
        <path d="M0 -7.5 C-2 -3 -2 3 0 7.5" stroke="#D4A574" strokeWidth="1.5" fill="none" />
      </g>
      {/* Bean 4 */}
      <g transform="translate(165, 28) rotate(10)">
        <ellipse rx="9" ry="6.5" stroke="#D4A574" strokeWidth="2" fill="#6F4E37" fillOpacity="0.2" />
        <path d="M0 -6.5 C-1.5 -2 -1.5 2 0 6.5" stroke="#D4A574" strokeWidth="1.5" fill="none" />
      </g>
      {/* Bean 5 */}
      <g transform="translate(210, 32) rotate(-25)">
        <ellipse rx="11" ry="7" stroke="#D4A574" strokeWidth="2" fill="#6F4E37" fillOpacity="0.25" />
        <path d="M0 -7 C-2 -3 -2 3 0 7" stroke="#D4A574" strokeWidth="1.5" fill="none" />
      </g>
      {/* Bean 6 */}
      <g transform="translate(255, 26) rotate(35)">
        <ellipse rx="10" ry="6.5" stroke="#D4A574" strokeWidth="2" fill="#6F4E37" fillOpacity="0.2" />
        <path d="M0 -6.5 C-2 -2 -2 2 0 6.5" stroke="#D4A574" strokeWidth="1.5" fill="none" />
      </g>

      {/* Small dots scattered */}
      <circle cx="52" cy="20" r="1.5" fill="#D4A574" fillOpacity="0.15" />
      <circle cx="95" cy="42" r="1" fill="#D4A574" fillOpacity="0.15" />
      <circle cx="145" cy="18" r="1.5" fill="#D4A574" fillOpacity="0.1" />
      <circle cx="190" cy="45" r="1" fill="#D4A574" fillOpacity="0.15" />
      <circle cx="235" cy="15" r="1.5" fill="#D4A574" fillOpacity="0.1" />
    </svg>
  );
}

export function CoffeeBeansSmall({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g transform="translate(20, 20) rotate(-20)">
        <ellipse rx="12" ry="8" stroke="#D4A574" strokeWidth="2" fill="#6F4E37" fillOpacity="0.25" />
        <path d="M0 -8 C-2 -3 -2 3 0 8" stroke="#D4A574" strokeWidth="1.5" fill="none" />
      </g>
    </svg>
  );
}
