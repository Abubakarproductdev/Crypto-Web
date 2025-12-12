import Spline from '@splinetool/react-spline';
import Card from '../components/card';
import React, { useEffect, useState } from "react";

const Hero = () => {
  const [prices, setPrices] = useState([]);
  const [searchCoin, setSearchCoin] = useState("");

  useEffect(() => {
    fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1")
      .then((res) => res.json())
      .then((data) => setPrices(data))
      .catch((err) => console.error(err));
  }, []);


  const filteredCoins = prices.filter((coin) =>
    coin.name.toLowerCase().includes(searchCoin.toLowerCase()) ||
    coin.symbol.toLowerCase().includes(searchCoin.toLowerCase())
  );

  return (
    <div className="mainsec relative ">
      {/* Background */}
      <div className="backpaper fixed w-screen h-screen">
        <Spline scene="https://prod.spline.design/78a10XGY3T-SjVJP/scene.splinecode" />
      </div>

      {/* Content */}
      <div className="lower flex pt-35 items-center justify-center px-4">
        <div className="texts relative text-amber-50 max-w-5xl text-center">
          <h1 className="text-6xl font-bold mb-4">Crypto Marketplace</h1>
          <p className="mb-6 text-lg">
            We're the most trusted place for people and businesses to buy, sell, and manage crypto. Simply and securely buy, sell, and manage hundreds of cryptocurrencies.
          </p>

          {/* Search bar */}
          <div className="searchbar flex justify-center mb-6 mt-4">
            <input
              name="Search"
              onChange={(e) => setSearchCoin(e.target.value)}
              value={searchCoin}
              placeholder="Search Coins..."
              className="h-13 w-130 px-4 rounded-2xl border-1 backdrop-blur-md placeholder-white text-white shadow-md focus:outline-none transition"
            />
          </div>

          {/* Coins Table */}
          <div className="coins backdrop-blur-sm p-5 flex-col w-full">
            <div className="card h-10 w-full justify-between items-center px-3 flex">
              <p>#</p>
              <p>Coins</p>
              <p>Price</p>
              <p>24h Change</p>
              <p>Market Cap</p>
            </div>
            <div className="w-full border-t-2 border-white"></div>

            {/* Render Cards */}
            {filteredCoins.map((coin, index) => (
              <Card
                key={coin.id}
                id={coin.id} 
                rank={index + 1}
                name={coin.name}
                symbol={coin.symbol}
                image={coin.image}
                price={coin.current_price}
                change={coin.price_change_percentage_24h}
                marketCap={coin.market_cap}
                coinSymbol={coin.symbol}
              />
            ))}

            {/* If no results */}
            {filteredCoins.length === 0 && (
              <p className="text-gray-300 mt-4">No coins found</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
