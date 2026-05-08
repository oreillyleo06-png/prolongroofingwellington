type Props = { label?: string; className?: string };

export default function RoofPlaceholder({ label = "Wellington roof installation by Prolong Roofing", className = "" }: Props) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative bg-[#2A2A2A] overflow-hidden ${className}`}
    >
      <svg
        className="absolute inset-0 m-auto opacity-25"
        width="160" height="160" viewBox="0 0 64 64" fill="none" stroke="white" strokeWidth="1.4" strokeLinejoin="round"
      >
        <path d="M6 30 L32 10 L58 30" />
        <path d="M12 28 V54 H52 V28" />
        <path d="M28 54 V40 H36 V54" />
        <path d="M14 36 H22 V44 H14 Z" />
      </svg>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.35)_100%)]" />
    </div>
  );
}
