from model import predict_stock
from sentiment import get_sentiment

def analyze_stock(ticker):
    pred = predict_stock(ticker)
    sent = get_sentiment(ticker)

    prediction = pred["prediction"]
    confidence = pred["confidence"]
    sentiment = sent["sentiment"]
    score = sent["score"]

    signal = "HOLD"

    if prediction == "UP" and sentiment == "Positive":
        signal = "BUY"
    elif prediction == "DOWN" and sentiment == "Negative":
        signal = "SELL"

    return {
        "ticker": ticker.upper(),
        "prediction": prediction,
        "confidence": confidence,
        "sentiment": sentiment,
        "score": score,
        "signal": signal
    }