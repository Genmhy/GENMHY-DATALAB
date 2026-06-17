export function Sidebar() {
  return (
    <aside className="w-72 border-r border-white/10 bg-zinc-950">
      <div className="p-6">
        <h2 className="font-bold tracking-wide">
          GENMHY
        </h2>
      </div>

      <nav className="space-y-2 px-4">
        <a
          href="#"
          className="block rounded-lg px-4 py-3 hover:bg-white/5"
        >
          Overview
        </a>

        <a
          href="#"
          className="block rounded-lg px-4 py-3 hover:bg-white/5"
        >
          Revenue
        </a>

        <a
          href="#"
          className="block rounded-lg px-4 py-3 hover:bg-white/5"
        >
          AI Agents
        </a>

        <a
          href="#"
          className="block rounded-lg px-4 py-3 hover:bg-white/5"
        >
          Delivery OS
        </a>

        <a
          href="#"
          className="block rounded-lg px-4 py-3 hover:bg-white/5"
        >
          Automation
        </a>
      </nav>
    </aside>
  );
}
