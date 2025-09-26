// Use `const` for bindings that won't be reassigned, `let` for mutable ones.
// Comment: shows immutability of `const` binding vs reassignable `let`.
const PI = 3.14159; // cannot be reassigned (binding is constant)
let radius = 2;     // can be changed
radius = radius + 1;

console.log(`Area ~ ${PI * radius * radius}`);
