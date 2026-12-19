// ============================================================
// Лабораторна робота №9
// Ініціалізація змінних. Робота з JavaScript в консолі браузера
// ============================================================

// ------------------------------------------------------------
// Завдання 1. Hoisting
// Передбачення:
//   console.log(a) -> undefined (var піднімається, але не ініціалізується)
//   console.log(b) -> ReferenceError (let у тимчасовій мертвій зоні)
//   console.log(c) -> ReferenceError (const у тимчасовій мертвій зоні)
// ------------------------------------------------------------
console.log("--- Завдання 1. Hoisting ---");

try {
    console.log(a); // undefined
} catch (error) {
    console.log(error.name + ": " + error.message);
}
var a = 10;

try {
    console.log(b); // ReferenceError: Cannot access 'b' before initialization
} catch (error) {
    console.log(error.name + ": " + error.message);
}
let b = 20;

try {
    console.log(c); // ReferenceError: Cannot access 'c' before initialization
} catch (error) {
    console.log(error.name + ": " + error.message);
}
const c = 30;

// ------------------------------------------------------------
// Завдання 2. Область видимості
// Передбачення:
//   console.log(x) -> 5 (var має функціональну область видимості)
//   console.log(y) -> ReferenceError (let має блокову область видимості)
//   console.log(z) -> ReferenceError (const має блокову область видимості)
// ------------------------------------------------------------
console.log("--- Завдання 2. Область видимості ---");

function testScope() {
    if (true) {
        var x = 5;
        let y = 10;
        const z = 15;
    }

    try {
        console.log(x); // 5
    } catch (error) {
        console.log(error.name + ": " + error.message);
    }

    try {
        console.log(y); // ReferenceError: y is not defined
    } catch (error) {
        console.log(error.name + ": " + error.message);
    }

    try {
        console.log(z); // ReferenceError: z is not defined
    } catch (error) {
        console.log(error.name + ": " + error.message);
    }
}

testScope();

// ------------------------------------------------------------
// Завдання 3. Приведення типів
// Передбачення:
//   5 + "5"       -> "55"  (число перетворюється в рядок)
//   "5" - 2       -> 3     (рядок перетворюється в число)
//   true + false  -> 1     (true = 1, false = 0)
//   null + 1      -> 1     (null = 0)
//   undefined + 1 -> NaN
//   0 == false    -> true  (нестроге порівняння з приведенням типів)
//   0 === false   -> false (строге порівняння без приведення типів)
// ------------------------------------------------------------
console.log("--- Завдання 3. Приведення типів ---");

console.log(5 + "5"); // "55"
console.log("5" - 2); // 3
console.log(true + false); // 1
console.log(null + 1); // 1
console.log(undefined + 1); // NaN
console.log(0 == false); // true
console.log(0 === false); // false

// ------------------------------------------------------------
// Завдання 4. const та Object.freeze()
// ------------------------------------------------------------
console.log("--- Завдання 4. Об'єкт і Object.freeze() ---");

const person = {
    name: "John",
    age: 30
};

person.age = 31;
person.city = "New York";
console.log(person); // { name: "John", age: 31, city: "New York" }

// const забороняє переприсвоєння змінної:
// person = { name: "Alice", age: 25 }; // TypeError: Assignment to constant variable

// Object.freeze() робить об'єкт незмінним:
Object.freeze(person);

person.age = 40; // зміна ігнорується
person.country = "UA"; // додавання ігнорується
console.log(person); // { name: "John", age: 31, city: "New York" }
console.log(Object.isFrozen(person)); // true

// ------------------------------------------------------------
// Завдання 5. checkType(value)
// ------------------------------------------------------------
console.log("--- Завдання 5. checkType(value) ---");

function checkType(value) {
    return typeof value;
}

console.log(checkType(10)); // "number"
console.log(checkType("Hello")); // "string"
console.log(checkType(null)); // "object" (особливість JavaScript)
console.log(checkType(undefined)); // "undefined"
console.log(checkType(true)); // "boolean"
console.log(checkType({ name: "Alice" })); // "object"
console.log(checkType([1, 2, 3])); // "object"
console.log(checkType(function () { })); // "function"
