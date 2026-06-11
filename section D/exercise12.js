// Prices array
let pricesUSD = [10.50, 20.00, 5.25];

// 1. Total cost using reduce()
let totalCost = pricesUSD.reduce((sum, price) => sum + price, 0);

console.log("Total Cost:", totalCost);

// 2. Maximum price using reduce()
let maxPrice = pricesUSD.reduce((max, price) => {
    return price > max ? price : max;
}, pricesUSD[0]);

console.log("Maximum Price:", maxPrice);

// 3. Count prices greater than $15 using reduce()
let countGreaterThan15 = pricesUSD.reduce((count, price) => {
    return price > 15 ? count + 1 : count;
}, 0);

console.log("Count > $15:", countGreaterThan15);