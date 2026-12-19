// ============================================================
// Лабораторна робота №11
// Робота з функціями та функціональними виразами у JavaScript
// Варіант 2
// ============================================================

// ------------------------------------------------------------
// Завдання 1. Іменована функція findMax(a, b)
// ------------------------------------------------------------
function findMax(a, b) {
    return a > b ? a : b;
}

console.log("Завдання 1. findMax(10, 25) = " + findMax(10, 25)); // 25
console.log("Завдання 1. findMax(-5, -12) = " + findMax(-5, -12)); // -5

// ------------------------------------------------------------
// Завдання 2. Функціональний вираз subtract(a, b)
// ------------------------------------------------------------
const subtract = function (a, b) {
    return a - b;
};

console.log("Завдання 2. subtract(20, 7) = " + subtract(20, 7)); // 13

// ------------------------------------------------------------
// Завдання 3. Стрілкова функція sqrt(n)
// ------------------------------------------------------------
const sqrt = (n) => Math.sqrt(n);

console.log("Завдання 3. sqrt(16) = " + sqrt(16)); // 4
console.log("Завдання 3. sqrt(2) = " + sqrt(2)); // 1.4142135623730951

// ------------------------------------------------------------
// Завдання 4. Рекурсивна функція geometricProgression(n, a, r)
// Сума перших n членів ряду: a + a*r + a*r^2 + ... + a*r^(n-1)
// ------------------------------------------------------------
function geometricProgression(n, a, r) {
    if (n === 1) {
        return a;
    }

    return a * Math.pow(r, n - 1) + geometricProgression(n - 1, a, r);
}

console.log("Завдання 4. geometricProgression(5, 2, 3) = " + geometricProgression(5, 2, 3)); // 242
console.log("Завдання 4. geometricProgression(4, 1, 2) = " + geometricProgression(4, 1, 2)); // 15

// ------------------------------------------------------------
// Завдання 5. Замикання createDivider(divisor)
// ------------------------------------------------------------
function createDivider(divisor) {
    return function (number) {
        return number / divisor;
    };
}

const divideBy2 = createDivider(2);
const divideBy5 = createDivider(5);

console.log("Завдання 5. divideBy2(10) = " + divideBy2(10)); // 5
console.log("Завдання 5. divideBy5(100) = " + divideBy5(100)); // 20

// ------------------------------------------------------------
// Завдання 6*. Колбек-функція processSet(set, callback)
// ------------------------------------------------------------
function processSet(set, callback) {
    set.forEach(element => {
        callback(element);
    });
}

const numbers = new Set([1, 2, 3, 4, 5]);

processSet(numbers, (number) => {
    console.log("Завдання 6. Елемент множини: " + number);
});
