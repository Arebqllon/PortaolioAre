import React from "react";

export function AtomBadge({
  children,
  variant = "secondary",
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "positive";
}) {
  const styles =
    variant === "primary"
      ? "bg-[var(--primary-container)] text-[var(--on-primary-container)]"
      : variant === "positive"
      ? "bg-[var(--positive-container)] text-[var(--positive)]"
      : "bg-[var(--secondary-container)] text-[var(--on-secondary-container)]";

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${styles}`}>
      {children}
    </span>
  );
}