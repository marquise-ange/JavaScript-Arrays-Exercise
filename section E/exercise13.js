// Array of users
let users = [
    { name: "Zoe", age: 30 },
    { name: "Adam", age: 25 },
    { name: "Charlie", age: 30 }
];

// 1. Sort by age (ascending)
let sortByAge = [...users].sort((a, b) => a.age - b.age);

console.log("Sorted by age:", sortByAge);

// 2. Sort by age, then by name (alphabetical)
let sortByAgeThenName = [...users].sort((a, b) => {
    if (a.age === b.age) {
        return a.name.localeCompare(b.name); // alphabetical order
    }
    return a.age - b.age;
});

console.log("Sorted by age then name:", sortByAgeThenName);