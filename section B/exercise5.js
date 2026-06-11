// Array of product objects
let products = [
    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Mouse", price: 25 },
    { id: 3, name: "Keyboard", price: 75 }
];

// Find the product with id = 2
let productById = products.find(product => product.id === 2);

console.log("Product with ID 2:", productById);

// Find the index of the first product with price > 1000
let expensiveProductIndex = products.findIndex(
    product => product.price > 1000
);

console.log("Index of product with price > 1000:", expensiveProductIndex);