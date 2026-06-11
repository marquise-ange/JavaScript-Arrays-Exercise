// Shopping cart array
let cart = [
    { id: 1, name: "Shirt", price: 20, quantity: 2 },
    { id: 2, name: "Pants", price: 50, quantity: 1 }
];

// 1. Calculate total cost using reduce()
let totalCost = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
}, 0);

console.log("Total Cost:", totalCost);

// 2. Modify quantity of item with id = 1
let updatedCart = cart.map(item => {
    if (item.id === 1) {
        return { ...item, quantity: 3 };
    }
    return item;
});

console.log("Updated Cart:", updatedCart);

// 3. Remove item with id = 2 using filter()
let filteredCart = cart.filter(item => item.id !== 2);

console.log("Filtered Cart:", filteredCart);