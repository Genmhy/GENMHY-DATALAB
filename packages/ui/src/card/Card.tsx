import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
}

export function Card({ children }: CardProps) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-white/10
        bg-zinc-900
        p-6
      "
    >
      {children}
    </div>
  );
}