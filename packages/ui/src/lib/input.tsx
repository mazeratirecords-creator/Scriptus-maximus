import {
  forwardRef,
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";

type InputVariant = "default" | "ghost";

const baseClass = "sm-input";
const ghostClass = "sm-input sm-input-ghost";

export const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement> & { variant?: InputVariant }
>(function Input({ className = "", variant = "default", ...props }, ref) {
  const resolved = variant === "ghost" ? ghostClass : baseClass;
  return <input ref={ref} className={`${resolved} ${className}`} {...props} />;
});

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement> & { variant?: InputVariant }
>(function Textarea({ className = "", variant = "default", ...props }, ref) {
  const resolved = variant === "ghost" ? ghostClass : baseClass;
  return (
    <textarea
      ref={ref}
      className={`${resolved} min-h-[80px] resize-y ${className}`}
      {...props}
    />
  );
});
