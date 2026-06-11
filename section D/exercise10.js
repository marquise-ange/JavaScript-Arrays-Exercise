// Array of prices in USD
let pricesUSD = [10.50, 20.00, 5.25];

// Exchange rate
const exchangeRate = 1.3;

// Convert prices to local currency
let localPrices = pricesUSD.map(price => price * exchangeRate);

console.log("Local Currency Prices:", localPrices);

// Create formatted strings
let formattedPrices = pricesUSD.map(
    price => `Item price: $${price.toFixed(2)}`
);

console.log("Formatted Prices:", formattedPrices);