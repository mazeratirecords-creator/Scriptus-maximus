import { forwardRef, type ButtonHTMLAttributes } from "react";

type ButtonVariant =
  | "default"
  | "danger"
  | "system"
  | "primary"
  | "ghost"
  | "destructive"
  | "canon"
  | "drift";

type ButtonSize = "sm" | "md" | "lg";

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

const SIZE_CLASS: Record<ButtonSize, string> = {
  sm: "sm-button-sm",
  md: "",
  lg: "sm-button-lg",
};

export const Button = forwardRef<
  HTMLButtonElement,
  ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
  }
>(function Button(
  {
    className = "",
    disabled,
    variant = "default",
    size = "md",
    loading = false,
    type = "button",
    children,
    ...props
  },
  ref,
) {
  const variantClass = VARIANT_CLASS[variant] ?? VARIANT_CLASS.default;
  const sizeClass = SIZE_CLASS[size] ?? "";
  const isDisabled = disabled || loading;

  return (
    <button
      ref={ref}
      type={type}
      className={`${variantClass} ${sizeClass} ${className}`}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && (
        <svg
          className="h-3.5 w-3.5 animate-spin"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            className="opacity-25"
          />
          <path
            d="M4 12a8 8 0 018-8"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            className="opacity-75"
          />
        </svg>
      )}
      {children}
    </button>
  );
});
