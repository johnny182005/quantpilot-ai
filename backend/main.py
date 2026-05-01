from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from stock import get_stock_data
from model import predict_stock
from sentiment import get_sentiment
from analyze import analyze_stock

app = FastAPI()

# Allow frontend to call the API (CORS)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "QuantPilot API Running"}

@app.get("/stock/{ticker}")
def stock_info(ticker: str):
    return get_stock_data(ticker)

@app.get("/predict/{ticker}")
def prediction(ticker: str):
    return predict_stock(ticker)

@app.get("/sentiment/{ticker}")
def sentiment_route(ticker: str):
    return get_sentiment(ticker)

@app.get("/analyze/{ticker}")
def final_analysis(ticker: str):
    return analyze_stock(ticker)