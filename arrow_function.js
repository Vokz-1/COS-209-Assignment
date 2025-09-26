// Arrow functions are shorter and capture the surrounding `this`.
// Comment: demonstrate arrow used as callback and lexical `this` with a class.
const add = (a, b) => a + b; // simple arrow function

class Counter {
  constructor() {
    this.count = 0;
    // arrow function keeps `this` bound to the instance
    this.increment = () => { this.count += 1; };
  }
}
const c = new Counter();
c.increment();
console.log(c.count); // 1
