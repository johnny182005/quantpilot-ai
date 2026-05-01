function Header() {
  return (
    <header className="w-full px-6 py-5 flex items-center justify-between animate-fade-in">
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center shadow-lg shadow-accent-purple/20">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
            <polyline points="16 7 22 7 22 13" />
          </svg>
        </div>
        <span className="text-white font-bold text-lg tracking-tight">
          Quant<span className="text-accent-purple">Pilot</span>
        </span>
      </div>

      {/* Status Badge */}
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-200/50 border border-white/5">
        <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
        <span className="text-xs text-gray-400 font-medium">Live</span>
      </div>
    </header>
  );
}

export default Header;
