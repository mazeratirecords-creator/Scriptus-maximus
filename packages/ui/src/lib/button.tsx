import type { ButtonHTMLAttributes } from "react";

type ButtonVariant =
  | "default"
  | "danger"
  | "system"
  | "primary"
  | "ghost"
  | "destructive"
  | "canon"
  | "drift";

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  default: "sm-button sm-button-system",
  system: "sm-button sm-button-system",
  primary: "sm-button sm-button-primary",
  ghost: "sm-button sm-button-ghost",
  danger: "sm-button sm-button-destructive",
  destructive: "sm-button sm-button-destructive",
  canon: "sm-button sm-button-canon",
  drift: "sm-button sm-button-drift",
};

export function Button({
  className = "",
  disabled,
  variant = "default",
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
}) {
  const variantClass = VARIANT_CLASS[variant] ?? VARIANT_CLASS.default;

  return (
    <button
      type={type}
      className={`${variantClass} ${className}`}
      disabled={disabled}
      {...props}
    />
  );
}
