import yfinance as yf
import ta

def get_stock_data(ticker):
    stock = yf.Ticker(ticker)
    hist = stock.history(period="3mo")

    if hist.empty:
        return {"error": "Invalid ticker"}

    # Indicators
    hist["rsi"] = ta.momentum.RSIIndicator(hist["Close"]).rsi()
    hist["macd"] = ta.trend.MACD(hist["Close"]).macd()
    hist["sma20"] = hist["Close"].rolling(window=20).mean()

    latest = hist.iloc[-1]

    signal = "HOLD"

    if latest["rsi"] < 30:
        signal = "BUY"
    elif latest["rsi"] > 70:
        signal = "SELL"

    return {
    "ticker": ticker.upper(),
    "close": round(latest["Close"], 2),
    "rsi": round(latest["rsi"], 2),
    "macd": round(latest["macd"], 2),
    "sma20": round(latest["sma20"], 2),
    "signal": signal
}