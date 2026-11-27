import React from "react";

export function AtomCubeBadge({ children, size = 40 }: { children: React.ReactNode; size?: number }) {
  return (
    <span
      className="cube-3d-badge"
      style={{ width: `${size}px`, height: `${size}px` }}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}