export function TopBar() {
  return (
    <header className="flex items-center justify-between border-b border-white/10 px-8 py-4">
      <div>
        <h2 className="text-lg font-semibold">
          GENMHY Command Center
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <button className="rounded-lg border border-white/10 px-4 py-2">
          Notifications
        </button>

        <div className="h-10 w-10 rounded-full bg-zinc-700" />
      </div>
    </header>
  );
}
