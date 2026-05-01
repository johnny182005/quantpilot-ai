const EXAMPLES = ['AAPL', 'TSLA', 'GOOGL', 'MSFT', 'AMZN', 'NVDA'];

function SearchBar({ ticker, setTicker, onAnalyze, loading }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !loading) {
      onAnalyze();
    }
  };

  return (
    <div className="w-full max-w-xl animate-slide-up">
      {/* Input Row */}
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <input
            id="ticker-input"
            type="text"
            value={ticker}
            onChange={(e) => setTicker(e.target.value.toUpperCase())}
            onKeyDown={handleKeyDown}
            placeholder="Enter stock ticker..."
            disabled={loading}
            className="glow-input w-full px-5 py-3.5 rounded-2xl bg-surface-200/60 border border-white/8 text-white placeholder-gray-500 text-sm font-medium tracking-wide outline-none disabled:opacity-50 font-mono"
            autoComplete="off"
            spellCheck="false"
          />
          {/* Search Icon */}
          <svg
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>

        <button
          id="analyze-button"
          onClick={onAnalyze}
          disabled={loading}
          className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-accent-purple to-accent-blue text-white text-sm font-semibold tracking-wide whitespace-nowrap
                     shadow-lg shadow-accent-purple/20 hover:shadow-accent-purple/40 hover:scale-[1.03]
                     active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          {loading ? 'Analyzing...' : 'Analyze'}
        </button>
      </div>

      {/* Quick Pick Tickers */}
      <div className="flex flex-wrap items-center gap-2 mt-4 justify-center">
        <span className="text-xs text-gray-500 mr-1">Try:</span>
        {EXAMPLES.map((t) => (
          <button
            key={t}
            onClick={() => {
              setTicker(t);
            }}
            className="px-3 py-1 rounded-lg bg-surface-300/50 border border-white/5 text-xs text-gray-400 font-mono font-medium
                       hover:bg-accent-purple/10 hover:text-accent-purple hover:border-accent-purple/20
                       transition-all duration-200 cursor-pointer"
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchBar;
