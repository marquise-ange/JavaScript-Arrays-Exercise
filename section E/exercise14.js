// Array of users
let users = [
    { name: "Zoe", age: 30 },
    { name: "Adam", age: 25 },
    { name: "Charlie", age: 30 }
];

// 1. Use map() to extract only names
let userNames = users.map(user => user.name);

console.log("User Names:", userNames);

// 2. Use filter() to get users older than 28
let olderUsers = users.filter(user => user.age > 28);

console.log("Users older than 28:", olderUsers);