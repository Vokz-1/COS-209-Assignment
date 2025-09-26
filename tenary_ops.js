// Ternary operator chooses between two expressions.
// Comment: useful for inline conditional values/returns.
const score = 82;
const grade = score >= 90 ? 'A' : score >= 75 ? 'B' : 'C';

console.log(`Score ${score} = Grade ${grade}`); // "Score 82 = Grade B"
