// Destructuring extracts values from objects/arrays into variables.
// Comment: concise access to nested data.
const user = { id: 1, name: 'Sam', address: { city: 'Lagos', zip: '10001' } };
const { name, address: { city } } = user; // pull name and nested city

const coords = [10, 20];
const [x, y] = coords; // array destructuring

console.log(name, city, x, y); // "Sam", "Lagos", 10, 20
