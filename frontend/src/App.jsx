import { useState } from 'react';
import axios from 'axios';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import ResultCards from './components/ResultCards';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';
import Footer from './components/Footer';

const API_BASE = 'https://quantpilot-ai-1.onrender.com';

function App() {
  const [ticker, setTicker] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    const cleanTicker = ticker.trim().toUpperCase();

    if (!cleanTicker) {
      setError('Please enter a stock ticker');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await axios.get(`${API_BASE}/analyze/${cleanTicker}`);
      setResult(response.data);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError(`Ticker "${cleanTicker}" not found. Please try another.`);
      } else if (err.code === 'ERR_NETWORK') {
        setError('Cannot connect to server. Make sure the backend is running.');
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen">
      {/* Animated Background */}
      <div className="bg-mesh" />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />

        <main className="flex-1 flex flex-col items-center px-4 sm:px-6">
          {/* Hero Section */}
          <section className="text-center mt-12 sm:mt-20 mb-10 sm:mb-14 max-w-2xl animate-fade-in">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4">
              <span className="bg-gradient-to-r from-accent-purple via-accent-blue to-accent-green bg-clip-text text-transparent">
                QuantPilot
              </span>{' '}
              <span className="text-white">AI</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-400 font-light leading-relaxed max-w-lg mx-auto">
              AI‑Powered Stock Prediction &amp; Sentiment Dashboard
            </p>
          </section>

          {/* Search */}
          <SearchBar
            ticker={ticker}
            setTicker={setTicker}
            onAnalyze={handleAnalyze}
            loading={loading}
          />

          {/* States */}
          {loading && <Loader />}
          {error && <ErrorMessage message={error} />}
          {result && !loading && <ResultCards data={result} />}
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;
