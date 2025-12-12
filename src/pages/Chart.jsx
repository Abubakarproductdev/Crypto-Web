import React from "react";
import Navbar from "../components/Navbar";
import { getTradingViewSymbol } from "../components/tradingViewMapping";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";



const Chart = () => {

    const { coinSymbol, id } = useParams();
    const tvSymbol = getTradingViewSymbol(coinSymbol);
    const [price, setPrice] = useState(null)

    useEffect(() => {
        fetch(`https://api.coingecko.com/api/v3/coins/${id}`)
            .then((res) => res.json())
            .then((data) => setPrice(data))
            .catch((err) => console.error(err));
    }, []);



    return (
        <div className="min-h-screen bg-neutral-950 text-white p-6">
            <Navbar />
            {/* Top Section with Price */}
            <div className="pt-20 ml-4 mb-6">
                <h1 className="text-3xl font-bold">
                    {price ? (
                        <h1 className="text-3xl font-bold">
                            {price.name} {price.market_data.current_price.usd} USDT{" "}
                            <span className="text-red-500 text-lg">
                                ({price.market_data.price_change_24h})
                            </span>
                        </h1>
                    ) : (
                        <h1 className="text-xl text-gray-400">Loading...</h1>
                    )}
                </h1>
            </div>

            {/* Chart */}
            <div className="w-full h-[400px] rounded-xl overflow-hidden shadow-lg mb-8">
                <iframe
                    src={`https://s.tradingview.com/widgetembed/?frameElementId=tradingview&symbol=${tvSymbol}&interval=30&hidesidetoolbar=1&theme=dark`}

                    style={{ boxSizing: "border-box" }}
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    allowTransparency="true"
                    scrolling="no"
                    allowFullScreen={true}
                    title="TradingView Chart"
                ></iframe>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Trading Insights */}
                <div className="bg-neutral-900 p-5 rounded-xl shadow">
                    <h2 className="text-lg font-semibold mb-3">Trading Insights</h2>

                    {/* Sentiment Up (Buyers) */}
                    <p>
                        Buyer Ratio:{" "}
                        <span className="text-green-400 font-bold">
                            {price?.sentiment_votes_up_percentage ?? "N/A"}%
                        </span>
                    </p>

                    {/* Sentiment Down (Sellers) */}
                    <p>
                        Seller Ratio:{" "}
                        <span className="text-red-400 font-bold">
                            {price?.sentiment_votes_down_percentage ?? "N/A"}%
                        </span>
                    </p>

                    {/* Since CoinGecko doesn’t provide absolute buyer/seller/trader counts, 
      you can either remove these or keep placeholders */}
                    <p>Buyers: Not available</p>
                    <p>Sellers: Not available</p>
                    <p>Traders: Not available</p>
                </div>


                {/* Market Stats */}
                <div className="bg-neutral-900 p-5 rounded-xl shadow">
                    <h2 className="text-lg font-semibold mb-3">Market Stats</h2>

                    <p>
                        Market Cap: $
                        {price?.market_data?.market_cap?.usd?.toLocaleString() ?? "N/A"}
                    </p>
                    <p>
                        Fully Diluted Valuation (FDV): $
                        {price?.market_data?.fully_diluted_valuation?.usd?.toLocaleString() ?? "N/A"}
                    </p>
                    <p>
                        Circulating Supply:{" "}
                        {price?.market_data?.circulating_supply?.toLocaleString() ?? "N/A"}{" "}
                        {price?.symbol?.toUpperCase()}
                    </p>
                    <p>
                        Max Supply:{" "}
                        {price?.market_data?.max_supply?.toLocaleString() ?? "N/A"}{" "}
                        {price?.symbol?.toUpperCase()}
                    </p>
                    <p>
                        Total Supply:{" "}
                        {price?.market_data?.total_supply?.toLocaleString() ?? "N/A"}{" "}
                        {price?.symbol?.toUpperCase()}
                    </p>
                </div>

                {/* Performance */}
                <div className="bg-neutral-900 p-5 rounded-xl shadow">
                    <h2 className="text-lg font-semibold mb-3">Performance</h2>

                    {/* Market Cap Rank shows popularity */}
                    <p>
                        Popularity: #{price?.market_cap_rank ?? "N/A"}
                    </p>

                    {/* Dominance is not directly given by CoinGecko, so you can skip or calculate manually */}
                    <p>
                        Dominance: {price?.market_data?.market_cap?.usd && price?.market_data?.market_cap?.usd > 0
                            ? ((price?.market_data?.market_cap?.usd / price?.market_data?.market_cap?.usd) * 100).toFixed(2) + "%"
                            : "N/A"}
                    </p>

                    {/* 24h Volume */}
                    <p>
                        Volume (24h): $
                        {price?.market_data?.total_volume?.usd?.toLocaleString() ?? "N/A"}
                    </p>

                    {/* 30d Volume is not provided directly, so we use 24h repeatedly or calculate via charts API */}
                    <p>
                        Volume (30d): N/A (needs /market_chart API)
                    </p>

                    {/* All Time High */}
                    <p>
                        All Time High (ATH): $
                        {price?.market_data?.ath?.usd?.toLocaleString() ?? "N/A"} (
                        {price?.market_data?.ath_change_percentage?.usd?.toFixed(2) ?? "N/A"}%)
                    </p>
                </div>


                {/* Market Details */}
                <div className="bg-neutral-900 p-5 rounded-xl shadow">
                    <h2 className="text-lg font-semibold mb-3">Market Details</h2>
                    <p>
                        Sentiment Up:{" "}
                        <span className="text-green-400">
                            {price?.sentiment_votes_up_percentage ?? "N/A"}%
                        </span>
                    </p>
                    <p>
                        Sentiment Down:{" "}
                        <span className="text-red-400">
                            {price?.sentiment_votes_down_percentage ?? "N/A"}%
                        </span>
                    </p>

                    <div className="mt-2">
                        <span className="px-2 py-1 bg-neutral-700 rounded-lg text-xs">mineable</span>{" "}
                        <span className="px-2 py-1 bg-neutral-700 rounded-lg text-xs">pow</span>{" "}
                        <span className="px-2 py-1 bg-neutral-700 rounded-lg text-xs">sha-256</span>{" "}
                        <span className="px-2 py-1 bg-neutral-700 rounded-lg text-xs">store-of-value</span>
                    </div>
                </div>


                {/* Network & Addresses */}
                <div className="bg-neutral-900 p-5 rounded-xl shadow">
                    <h2 className="text-lg font-semibold mb-3">Network & Addresses</h2>
                    <p>Arbitrum: 0xcb7C...f9De</p>
                    <p>Solana: 0xcbcf...2fBY</p>
                    <p>Ethereum: 0xcb7C...f9De</p>
                    <p>Base: 0xcb7C...f9De</p>
                </div>

                {/* Price History */}
                <div className="bg-neutral-900 p-5 rounded-xl shadow">
                    <h2 className="text-lg font-semibold mb-3">Public Interest</h2>

                    <p>
                        Alexa Rank:{" "}
                        <span className="text-green-400 font-bold">
                            {price?.public_interest_stats?.alexa_rank ?? "N/A"}
                        </span>
                    </p>

                    <p>
                        Bing Matches:{" "}
                        <span className="text-green-400 font-bold">
                            {price?.public_interest_stats?.bing_matches ?? "N/A"}
                        </span>
                    </p>
                </div>

            </div>
        </div>
    );
};

export default Chart;
