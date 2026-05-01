from newsapi import NewsApiClient
from textblob import TextBlob

API_KEY = "9237a7c8fad44d8fb495254bb3780ecf"

newsapi = NewsApiClient(api_key=API_KEY)


def get_sentiment(ticker):
    try:
        company_map = {
            "AAPL": "Apple Inc stock OR Apple earnings OR Apple shares",
            "TSLA": "Tesla stock OR Tesla earnings OR Tesla shares",
            "MSFT": "Microsoft stock OR Microsoft earnings",
            "NVDA": "NVIDIA stock OR NVIDIA earnings",
            "GOOGL": "Google stock OR Alphabet earnings"
        }

        search_term = company_map.get(ticker.upper(), ticker + " stock")

        articles = newsapi.get_everything(
            q=search_term,
            language="en",
            sort_by="publishedAt",
            page_size=5
        )

        headlines = []

        for article in articles["articles"]:
            if article["title"]:
                headlines.append(article["title"])

        if not headlines:
            return {
                "sentiment": "Neutral",
                "score": 0,
                "headlines": []
            }

        total = 0

        for h in headlines:
            total += TextBlob(h).sentiment.polarity

        avg = total / len(headlines)

        if avg > 0.1:
            label = "Positive"
        elif avg < -0.1:
            label = "Negative"
        else:
            label = "Neutral"

        return {
            "sentiment": label,
            "score": round(avg, 2),
            "headlines": headlines
        }

    except Exception as e:
        return {
            "sentiment": "Neutral",
            "score": 0,
            "error": str(e)
        }