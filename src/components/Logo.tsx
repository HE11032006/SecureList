interface LogoProps {
  className?: string;
  size?: number;
}

export function Logo({ className = "", size = 24 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size * 1.2}
      viewBox="0 0 100 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="6.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-label="SecureList Logo"
    >
      {/* Outer hand-drawn curve / shield loop */}
      <path d="M 58 16 C 45 15, 26 22, 16 42 C 6 62, 8 88, 20 102 C 30 112, 46 112, 64 92" />
      {/* Inner hand-drawn checkmark */}
      <path d="M 44 48 L 51 72 L 81 12" strokeWidth="7" />
    </svg>
  );
}
