function StockSummaryCard({ ticker, prediction, confidence }) {
  const isUp = prediction === 'UP';
  const color = isUp ? 'accent-green' : 'accent-red';
  const arrow = isUp ? '↑' : '↓';

  return (
    <div className="glass-card p-6 h-full flex flex-col">
      {/* Card Label */}
      <div className="flex items-center gap-2 mb-5">
        <div className={`w-2 h-2 rounded-full bg-${color}`} />
        <span className="text-xs text-gray-500 font-medium uppercase tracking-widest">
          Stock Summary
        </span>
      </div>

      {/* Ticker */}
      <h2 className="text-3xl font-extrabold text-white font-mono tracking-tight mb-4">
        {ticker}
      </h2>

      {/* Prediction */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs text-gray-500 font-medium">Prediction</span>
        <span className={`ml-auto flex items-center gap-1.5 px-3 py-1 rounded-lg text-sm font-bold bg-${color}/10 text-${color}`}>
          <span className="text-base">{arrow}</span>
          {prediction}
        </span>
      </div>

      {/* Confidence */}
      <div className="mt-auto">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs text-gray-500 font-medium">Confidence</span>
          <span className={`text-sm font-bold text-${color}`}>{confidence}%</span>
        </div>
        <div className="w-full h-2 rounded-full bg-surface-300 overflow-hidden">
          <div
            className={`h-full rounded-full bg-${color} transition-all duration-700 ease-out`}
            style={{ width: `${confidence}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default StockSummaryCard;
