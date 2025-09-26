// Spread copies/merges arrays and objects immutably.
// Comment: use spread to add items, clone arrays/objects, or forward properties.
const baseArr = [1, 2];
const arr2 = [...baseArr, 3, 4]; // [1,2,3,4]

const baseObj = { a: 1, b: 2 };
const obj2 = { ...baseObj, c: 3 }; // { a:1, b:2, c:3 }

// Forward props example (JSX-like pseudocode):
// <Button {...props} />  // forwards all properties to the Button element

console.log(arr2, obj2);
