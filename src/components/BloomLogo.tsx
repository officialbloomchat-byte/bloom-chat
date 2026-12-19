export function BloomLogo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="bloomWineGrad"
          x1="4"
          y1="4"
          x2="36"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#A02A4F" />
          <stop offset="50%" stopColor="#8B1E41" />
          <stop offset="100%" stopColor="#741835" />
        </linearGradient>
        <linearGradient
          id="bloomPetalGrad"
          x1="12"
          y1="10"
          x2="28"
          y2="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F6E2E8" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="11"
        fill="url(#bloomWineGrad)"
        stroke="#EBC3CF"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <path
        d="M20 10C17.2 14.2 17.2 19.2 20 22.8C22.8 19.2 22.8 14.2 20 10Z"
        fill="url(#bloomPetalGrad)"
      />
      <path
        d="M11.6 15.8C13.2 20.4 16.5 23.1 20 23.6C18.8 19.4 15.7 16.5 11.6 15.8Z"
        fill="url(#bloomPetalGrad)"
        fillOpacity="0.9"
      />
      <path
        d="M28.4 15.8C24.3 16.5 21.2 19.4 20 23.6C23.5 23.1 26.8 20.4 28.4 15.8Z"
        fill="url(#bloomPetalGrad)"
        fillOpacity="0.9"
      />
      <path
        d="M14.5 26.5C16.3 25.3 18.1 24.8 20 24.8C21.9 24.8 23.7 25.3 25.5 26.5L23 29.2L20 27.9L17 29.2L14.5 26.5Z"
        fill="#EBC3CF"
      />
    </svg>
  );
}
