// Original array with duplicates
let data = [1, 5, 2, 8, 5, 1, 9, 2];

// Method 1: Using filter() + indexOf()
let uniqueData1 = data.filter((value, index) => {
    return data.indexOf(value) === index;
});

console.log("Unique Data (filter + indexOf):", uniqueData1);

// Method 2: Using a manual loop + includes()
let uniqueData2 = [];

for (let i = 0; i < data.length; i++) {
    if (!uniqueData2.includes(data[i])) {
        uniqueData2.push(data[i]);
    }
}

console.log("Unique Data (loop + includes):", uniqueData2);