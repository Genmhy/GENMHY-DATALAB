import type { ReactNode } from "react";

interface ChartContainerProps {
  title: string;
  children?: ReactNode;
}

export function ChartContainer({
  title,
  children,
}: ChartContainerProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6 backdrop-blur">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold">
          {title}
        </h3>
      </div>

      <div className="h-80">
        {children}
      </div>
    </div>
  );
}
