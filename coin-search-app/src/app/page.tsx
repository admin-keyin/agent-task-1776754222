'use client';

import { useState } from 'react';
import Header from './components/Header';

// Define a type for Cryptocurrency data (simplified for now)
interface CryptoData {
  id: string;
  symbol: string;
  name: string;
  current_price: number | null;
  // Add other fields as needed from CoinGecko API
}

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [cryptoData, setCryptoData] = useState<CryptoData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!searchTerm) {
      setError('Please enter a coin name.');
      setCryptoData(null);
      return;
    }

    setIsLoading(true);
    setError(null);
    setCryptoData(null);

    try {
      // Using CoinGecko API - simplified example for searching a single coin
      // This endpoint expects a comma-separated list of IDs or a single ID.
      // For a search functionality, a more robust approach would be to fetch /coins/list first
      // to get all available IDs and then filter based on user input, or use /search endpoint.
      // For this example, we'll assume the user enters a valid CoinGecko ID (e.g., 'bitcoin').
      const response = await fetch(
        `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${searchTerm.toLowerCase()}`
      );

      if (!response.ok) {
        throw new Error(`Coin not found or API error. Status: ${response.status}`);
      }

      const data: CryptoData[] = await response.json();

      if (data && data.length > 0) {
        const coin = data[0];
        setCryptoData({
          id: coin.id,
          symbol: coin.symbol.toUpperCase(),
          name: coin.name,
          current_price: coin.current_price,
        });
      } else {
        setError(`Could not find data for "${searchTerm}". Please check the name and try again.`);
      }
    } catch (err: any) {
      console.error("API Fetch Error:", err);
      setError(`Error fetching data: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  // Function to handle pressing Enter key in the search input
  const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 flex flex-col items-center">
        <h1 className="text-4xl font-bold mb-6 text-primary-white">
          Cryptocurrency Price Tracker
        </h1>

        <div className="flex w-full max-w-md mb-8">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Search for a coin (e.g., bitcoin, ethereum)..."
            className="flex-grow px-4 py-3 rounded-l-lg border-2 border-accent-gray bg-secondary-black text-secondary-white focus:outline-none focus:ring-2 focus:ring-accent-gray"
          />
          <button
            onClick={handleSearch}
            disabled={isLoading}
            className="px-6 py-3 bg-accent-gray text-primary-white font-semibold rounded-r-lg hover:bg-secondary-white hover:text-primary-black disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-accent-gray"
          >
            {isLoading ? 'Loading...' : 'Search'}
          </button>
        </div>

        {error && (
          <div className="text-red-500 mb-4">{error}</div>
        )}

        {cryptoData && (
          <div className="bg-secondary-black p-6 rounded-lg shadow-lg border border-accent-gray w-full max-w-md text-center">
            <h2 className="text-2xl font-bold text-primary-white mb-2">
              {cryptoData.name} ({cryptoData.symbol})
            </h2>
            {cryptoData.current_price !== null ? (
              <p className="text-3xl font-bold text-secondary-white">
                ${cryptoData.current_price.toLocaleString()}
              </p>
            ) : (
              <p className="text-xl text-accent-gray">Price unavailable</p>
            )}
          </div>
        )}

        {!cryptoData && !isLoading && !error && (
          <div className="text-accent-gray mt-8">
            Enter a coin name above to see its price.
          </div>
        )}
      </main>
    </div>
  );
}
