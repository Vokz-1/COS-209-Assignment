// Uses common ES6 array methods to transform, filter, and aggregate data.
// Comment: map transforms items, filter selects items, reduce combines them.
const nums = [1, 2, 3, 4, 5];

const doubled = nums.map(n => n * 2);         // [2,4,6,8,10]
const evens = nums.filter(n => n % 2 === 0);  // [2,4]
const sum = nums.reduce((acc, n) => acc + n, 0); // 15

console.log({ doubled, evens, sum });
