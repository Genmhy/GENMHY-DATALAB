export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <div className="font-semibold tracking-wide">
          GENMHY DATALAB
        </div>

        <nav className="hidden gap-8 text-sm text-zinc-400 md:flex">
          <a href="#">Platform</a>
          <a href="#">Solutions</a>
          <a href="#">Agents</a>
          <a href="#">Resources</a>
        </nav>
      </div>
    </header>
  );
}