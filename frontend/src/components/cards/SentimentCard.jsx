function SentimentCard({ sentiment, score }) {
  const sentimentConfig = {
    Positive: { color: 'accent-green', emoji: '😊', label: 'Bullish Sentiment' },
    Negative: { color: 'accent-red', emoji: '😟', label: 'Bearish Sentiment' },
    Neutral:  { color: 'accent-yellow', emoji: '😐', label: 'Neutral Sentiment' },
  };

  const config = sentimentConfig[sentiment] || sentimentConfig.Neutral;

  // Map score from [-1, 1] to gauge position (0–100)
  const gaugeValue = Math.round(((score + 1) / 2) * 100);

  return (
    <div className="glass-card p-6 h-full flex flex-col">
      {/* Card Label */}
      <div className="flex items-center gap-2 mb-5">
        <div className={`w-2 h-2 rounded-full bg-${config.color}`} />
        <span className="text-xs text-gray-500 font-medium uppercase tracking-widest">
          Sentiment Analysis
        </span>
      </div>

      {/* Sentiment Badge */}
      <div className="flex items-center gap-3 mb-3">
        <span className="text-3xl">{config.emoji}</span>
        <div>
          <p className={`text-xl font-bold text-${config.color}`}>{sentiment}</p>
          <p className="text-xs text-gray-500">{config.label}</p>
        </div>
      </div>

      {/* Score */}
      <div className="mt-auto">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs text-gray-500 font-medium">Score</span>
          <span className="text-sm font-bold text-white font-mono">
            {score >= 0 ? '+' : ''}{score.toFixed(3)}
          </span>
        </div>

        {/* Mini Gauge */}
        <div className="relative w-full h-2 rounded-full bg-surface-300 overflow-hidden">
          {/* Center marker */}
          <div className="absolute left-1/2 top-0 w-px h-full bg-gray-600 z-10" />
          <div
            className={`h-full rounded-full bg-${config.color} transition-all duration-700 ease-out`}
            style={{ width: `${gaugeValue}%` }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-gray-600">−1</span>
          <span className="text-[10px] text-gray-600">0</span>
          <span className="text-[10px] text-gray-600">+1</span>
        </div>
      </div>
    </div>
  );
}

export default SentimentCard;
