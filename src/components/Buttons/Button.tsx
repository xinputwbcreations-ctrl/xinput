import type { ReactNode } from "react";
import Magnetic from "./Magnetic";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  external?: boolean;
  disabled?: boolean;
  type?: "button" | "submit";
  className?: string;
};

export default function Button({ children, href, onClick, variant = "primary", external, disabled, type = "button", className = "" }: Props) {
  const base = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-40";
  const look =
    variant === "primary"
      ? "bg-white text-black hover:bg-cyan-200 hover:shadow-[0_0_40px_-6px_rgba(34,211,238,0.7)]"
      : "border border-white/20 bg-white/5 text-white backdrop-blur-md hover:border-cyan-300/60 hover:bg-white/10";
  const cls = `${base} ${look} ${className}`;

  return (
    <Magnetic>
      {href && !disabled ? (
        <a href={href} onClick={onClick} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a>
      ) : (
        <button type={type} onClick={onClick} disabled={disabled} className={cls}>{children}</button>
      )}
    </Magnetic>
  );
}
