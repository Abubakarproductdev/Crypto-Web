// A helper function that maps CoinGecko symbols to TradingView symbols
export const getTradingViewSymbol = (symbol) => {
  if (!symbol) return null;

  // normalize to lowercase
  const coin = symbol.toLowerCase();

  // mapping common coins to Binance USDT pairs
  const mapping = {
    btc: "BINANCE:BTCUSDT",
    eth: "BINANCE:ETHUSDT",
    sol: "BINANCE:SOLUSDT",
    ada: "BINANCE:ADAUSDT",
    doge: "BINANCE:DOGEUSDT",
    xrp: "BINANCE:XRPUSDT",
    dot: "BINANCE:DOTUSDT",
    matic: "BINANCE:MATICUSDT",
    bnb: "BINANCE:BNBUSDT",
    ltc: "BINANCE:LTCUSDT"
    // add more as needed
  };

  // if not found, fallback to guessing with USDT
  return mapping[coin] || `BINANCE:${coin.toUpperCase()}USDT`;
};
