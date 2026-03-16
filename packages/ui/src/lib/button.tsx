import type { ButtonHTMLAttributes } from "react";

export function Button({
  className = "",
  disabled,
  variant,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "danger";
}) {
  const variantClass =
    variant === "danger"
      ? "border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-red-200"
      : "border-white/10 bg-white/5 hover:bg-white/10";
  return (
    <button
      type="button"
      className={`rounded-lg border px-3 py-2 text-sm font-medium disabled:opacity-50 disabled:pointer-events-none ${variantClass} ${className}`}
      disabled={disabled}
      {...props}
    />
  );
}
