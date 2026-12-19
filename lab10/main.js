// ============================================================
// Лабораторна робота №10
// Робота з циклами в JavaScript
// Варіант 2
// ============================================================

// ------------------------------------------------------------
// Завдання 1. Матриця з цифр 1 та 0 розміром n*n
// ------------------------------------------------------------
function buildMatrix(n) {
    const rows = [];

    for (let i = 0; i < n; i++) {
        const row = [];

        for (let j = 0; j < n; j++) {
            row.push((i + j) % 2 === 0 ? 1 : 0);
        }

        rows.push(row.join(" "));
    }

    return rows;
}

// ------------------------------------------------------------
// Завдання 2. Сума геометричної прогресії
// S = a + a*r + a*r^2 + ... + a*r^(n-1)
// ------------------------------------------------------------
function geometricSum(a, r, n) {
    let sum = 0;
    const terms = [];
    let term = a;

    for (let i = 0; i < n; i++) {
        sum += term;
        terms.push(String(term));
        term *= r;
    }

    return { series: terms.join(" + "), sum };
}

// ------------------------------------------------------------
// Завдання 3. Калькулятор (+, -, *, /, %)
// Нескінченний цикл while(true), вихід при введенні "end"
// ------------------------------------------------------------
function calculator() {
    while (true) {
        const operation = prompt("Введіть операцію (+, -, *, /, %) або end для виходу:");

        if (operation === null || operation.toLowerCase() === "end") {
            console.log("Калькулятор завершено.");
            return;
        }

        const a = Number(prompt("Введіть перше число:"));
        const b = Number(prompt("Введіть друге число:"));
        let result;

        switch (operation) {
            case "+":
                result = a + b;
                break;
            case "-":
                result = a - b;
                break;
            case "*":
                result = a * b;
                break;
            case "/":
                result = b === 0 ? "Помилка: ділення на нуль" : a / b;
                break;
            case "%":
                result = b === 0 ? "Помилка: ділення на нуль" : a % b;
                break;
            default:
                alert("Невідома операція: " + operation);
                console.log("Невідома операція: " + operation);
                continue;
        }

        const message = a + " " + operation + " " + b + " = " + result;
        alert(message);
        console.log(message);
    }
}

// ------------------------------------------------------------
// Запуск завдань
// ------------------------------------------------------------
const n1 = Number(prompt("Завдання 1. Введіть розмір матриці n:"));
console.log("Завдання 1. Матриця " + n1 + "x" + n1);
console.log(buildMatrix(n1).join("\n"));

const a = Number(prompt("Завдання 2. Введіть перший елемент a:"));
const r = Number(prompt("Завдання 2. Введіть співвідношення r:"));
const n2 = Number(prompt("Завдання 2. Введіть кількість членів n:"));
const geometric = geometricSum(a, r, n2);
console.log("Завдання 2. Ряд: " + geometric.series);
console.log("Завдання 2. Сума ряду: " + geometric.sum);

console.log("Завдання 3. Калькулятор");
calculator();
