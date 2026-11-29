export default function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#home" className={`flex items-center gap-2.5 ${className}`} aria-label="Xinput home">
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
        <path d="M2 2h9L2 11z" fill="#22d3ee" />
        <path d="M22 22h-9l9-9z" fill="#22d3ee" />
        <path d="M13 2h9v9z" fill="#8b5cf6" />
        <path d="M2 13v9h9z" fill="#8b5cf6" />
      </svg>
      <span className="font-display text-lg font-bold tracking-[0.12em]">XINPUT</span>
    </a>
  );
}
