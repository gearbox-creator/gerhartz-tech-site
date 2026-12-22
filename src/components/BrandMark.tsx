interface BrandMarkProps {
  className?: string;
  title?: string;
}

export function BrandMark({ className = 'h-10 w-10', title }: BrandMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
    >
      {title ? <title>{title}</title> : null}
      <path
        d="M11 3H53L61 11V53L53 61H11L3 53V11L11 3Z"
        fill="#0b0f17"
        stroke="#273244"
        strokeWidth="2.5"
      />
      <path
        d="M46 3H53L61 11V18"
        stroke="#f59e0b"
        strokeWidth="2.5"
        strokeLinecap="square"
      />
      <path
        d="M29 20H14V44H29V32.5H21.5"
        stroke="#f1f5f9"
        strokeWidth="4.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M35 20H50M42.5 20V44"
        stroke="#f59e0b"
        strokeWidth="4.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <rect x="47.5" y="40.5" width="4" height="4" fill="#38bdf8" />
    </svg>
  );
}
