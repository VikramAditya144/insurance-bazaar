export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        aria-hidden
        className="relative inline-flex h-7 w-7 items-center justify-center"
      >
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none">
          <defs>
            <linearGradient id="lg-mark" x1="0" y1="0" x2="32" y2="32">
              <stop offset="0%" stopColor="#0A2540" />
              <stop offset="100%" stopColor="#007AFF" />
            </linearGradient>
            <linearGradient id="lg-mark-glow" x1="0" y1="0" x2="0" y2="32">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M16 2.5 4.5 7.2v8.6c0 6.9 4.8 12.5 11.5 13.7 6.7-1.2 11.5-6.8 11.5-13.7V7.2L16 2.5Z"
            fill="url(#lg-mark)"
          />
          <path
            d="M16 4.5 6.4 8.4v7.4c0 5.6 3.9 10.3 9.6 11.6 5.7-1.3 9.6-6 9.6-11.6V8.4L16 4.5Z"
            fill="url(#lg-mark-glow)"
            opacity="0.35"
          />
          <path
            d="M11.5 16.6l3 3 6-6.4"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="font-display text-[15px] tracking-tight text-trust">
        Insurance{" "}
        <span className="font-semibold text-trust">Bazaar</span>
      </span>
    </span>
  );
}
