import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

type InputVariant = "default" | "ghost";

const baseClass = "sm-input";
const ghostClass = "sm-input sm-input-ghost";

export function Input({
  className = "",
  variant = "default",
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  variant?: InputVariant;
}) {
  const resolved = variant === "ghost" ? ghostClass : baseClass;
  return <input className={`${resolved} ${className}`} {...props} />;
}

export function Textarea({
  className = "",
  variant = "default",
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & {
  variant?: InputVariant;
}) {
  const resolved = variant === "ghost" ? ghostClass : baseClass;
  return (
    <textarea
      className={`${resolved} min-h-[80px] ${className}`}
      {...props}
    />
  );
}
