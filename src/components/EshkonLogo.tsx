export function EshkonLogo({
  variant = "dark",
  className = "",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const strokeColor = variant === "light" ? "#00E7B9" : "#009E9B";
  const textColor = variant === "light" ? "#FFFFFF" : "#007674";

  return (
    <span className={`inline-flex items-center gap-2 select-none ${className}`}>
      <svg
        width="28"
        height="24"
        viewBox="0 0 28 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M3 4H12.5M3 12H10.5M3 20H12.5"
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M16.5 4V20M24.5 4L17 12L24.5 20"
          stroke={variant === "light" ? "#00E7B9" : "#6536E8"}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className="font-display text-lg font-extrabold tracking-tight"
        style={{ color: textColor }}
      >
        ESH<span style={{ color: variant === "light" ? "#00E7B9" : "#071725" }}>KON</span>
      </span>
    </span>
  );
}

