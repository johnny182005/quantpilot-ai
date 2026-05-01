import StockSummaryCard from './cards/StockSummaryCard';
import SentimentCard from './cards/SentimentCard';
import SignalCard from './cards/SignalCard';

function ResultCards({ data }) {
  return (
    <section className="w-full max-w-4xl mt-12 mb-16 grid grid-cols-1 md:grid-cols-3 gap-5 px-2">
      <div className="animate-slide-up stagger-1 opacity-0">
        <StockSummaryCard
          ticker={data.ticker}
          prediction={data.prediction}
          confidence={data.confidence}
        />
      </div>
      <div className="animate-slide-up stagger-2 opacity-0">
        <SentimentCard
          sentiment={data.sentiment}
          score={data.score}
        />
      </div>
      <div className="animate-slide-up stagger-3 opacity-0">
        <SignalCard signal={data.signal} />
      </div>
    </section>
  );
}

export default ResultCards;
