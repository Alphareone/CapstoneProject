import { type ReactNode } from "react";

export default function Chip({
  active,
  disabled,
  dot,
  onClick,
  children,
}: {
  active?: boolean;
  disabled?: boolean;
  dot?: "g" | "a" | "r";
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <span
      aria-disabled={disabled}
      className={`chip ${active ? "chip-on" : ""} ${
        disabled ? "pointer-events-none cursor-not-allowed opacity-40" : ""
      }`}
      onClick={disabled ? undefined : onClick}
    >
      {dot && <i className={`dot ${dot}`} />}
      {children}
    </span>
  );
}