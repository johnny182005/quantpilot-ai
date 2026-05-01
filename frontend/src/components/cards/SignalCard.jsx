function SignalCard({ signal }) {
  const signalConfig = {
    BUY: {
      color: 'accent-green',
      bg: 'from-green-500/10 to-green-500/5',
      border: 'border-green-500/20',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      ),
      desc: 'Strong buy signal detected',
    },
    SELL: {
      color: 'accent-red',
      bg: 'from-red-500/10 to-red-500/5',
      border: 'border-red-500/20',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
          <polyline points="17 18 23 18 23 12" />
        </svg>
      ),
      desc: 'Sell signal — exercise caution',
    },
    HOLD: {
      color: 'accent-yellow',
      bg: 'from-yellow-500/10 to-yellow-500/5',
      border: 'border-yellow-500/20',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      ),
      desc: 'Hold position — monitor closely',
    },
  };

  const config = signalConfig[signal] || signalConfig.HOLD;

  return (
    <div className={`glass-card p-6 h-full flex flex-col items-center justify-center text-center bg-gradient-to-br ${config.bg} ${config.border}`}>
      {/* Card Label */}
      <div className="flex items-center gap-2 mb-5 self-start">
        <div className={`w-2 h-2 rounded-full bg-${config.color}`} />
        <span className="text-xs text-gray-500 font-medium uppercase tracking-widest">
          Trading Signal
        </span>
      </div>

      {/* Icon */}
      <div className={`text-${config.color} mb-4`}>
        {config.icon}
      </div>

      {/* Signal */}
      <h3 className={`text-4xl font-black tracking-wider text-${config.color} mb-2`}>
        {signal}
      </h3>

      <p className="text-xs text-gray-500 max-w-[180px]">{config.desc}</p>
    </div>
  );
}

export default SignalCard;
