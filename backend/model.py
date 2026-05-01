import yfinance as yf
import ta

from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split

def predict_stock(ticker):
    df = yf.download(ticker, period="1y", interval="1d")

    if df.empty:
        return {"error": "Invalid ticker"}

    close = df["Close"].squeeze()
    high = df["High"].squeeze()
    low = df["Low"].squeeze()
    volume = df["Volume"].squeeze()

    # Indicators
    df["rsi"] = ta.momentum.RSIIndicator(close).rsi()
    df["macd"] = ta.trend.MACD(close).macd()
    df["sma20"] = close.rolling(20).mean()
    df["atr"] = ta.volatility.AverageTrueRange(
        high=high,
        low=low,
        close=close
    ).average_true_range()

    # Target
    df["Tomorrow_Close"] = close.shift(-1)
    df["Target"] = (df["Tomorrow_Close"] > close).astype(int)

    df.dropna(inplace=True)

    X = df[["Close", "Volume", "rsi", "macd", "sma20", "atr"]]
    y = df["Target"]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, shuffle=False
    )

    model = RandomForestClassifier(
        n_estimators=100,
        random_state=42
    )

    model.fit(X_train, y_train)

    latest = X.iloc[-1:]
    pred = model.predict(latest)[0]
    prob = model.predict_proba(latest)[0]

    return {
        "ticker": ticker.upper(),
        "prediction": "UP" if pred == 1 else "DOWN",
        "confidence": round(max(prob) * 100, 2)
    }