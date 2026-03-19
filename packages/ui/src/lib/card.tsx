import type { HTMLAttributes } from "react";

type CardVariant =
  | "workspace"
  | "imperial"
  | "marble"
  | "archive"
  | "threat"
  | "container";

const VARIANT_CLASS: Record<CardVariant, string> = {
  workspace: "sm-card-workspace",
  imperial: "sm-card-imperial",
  marble: "sm-card-marble",
  archive: "sm-card-archive",
  threat: "sm-card-threat",
  container: "sm-card-container",
};

export function Card({
  className = "",
  variant = "workspace",
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  variant?: CardVariant;
}) {
  const baseClass = VARIANT_CLASS[variant] ?? VARIANT_CLASS.workspace;

  return <div className={`${baseClass} ${className}`} {...props} />;
}
