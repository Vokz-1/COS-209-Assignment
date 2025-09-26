// Defines a simple ES6 class with a method and constructor.
// Comment: shows how classes create reusable objects and methods.
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return `Hi, I'm ${this.name} and I'm ${this.age}.`;
  }
}

const p = new Person('Peter', 26);
console.log(p.greet()); // "Hi, I'm Peter and I'm 26."
