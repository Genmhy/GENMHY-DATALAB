import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export function Button({
  children,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        rounded-xl
        px-6
        py-3
        font-medium
        transition-all
        bg-white
        text-black
        hover:opacity-90
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}