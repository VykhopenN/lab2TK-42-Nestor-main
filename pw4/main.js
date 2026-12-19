// ============================================================
// Практична робота №4
// Робота з об'єктами в JavaScript. Прототипне наслідування
// Варіант 2 — "Онлайн-магазин"
// ============================================================

// ------------------------------------------------------------
// Базовий конструктор (прототипне наслідування для спільних методів)
// ------------------------------------------------------------
function Entity(name) {
    this.name = name;
}

Entity.prototype.getInfo = function () {
    return this.name;
};

// ------------------------------------------------------------
// Product — назва, ціна, категорія
// ------------------------------------------------------------
function Product(name, price, category) {
    Entity.call(this, name);
    this.price = price;
    this.category = category;
}

Product.prototype = Object.create(Entity.prototype);
Product.prototype.constructor = Product;

Product.prototype.getInfo = function () {
    return this.name + " (" + this.category + ") - " + this.price + " грн";
};

// ------------------------------------------------------------
// Order — список товарів, загальна сума, метод додавання товару
// ------------------------------------------------------------
function Order() {
    this.products = [];
    this.totalSum = 0;
}

Order.prototype.addProduct = function (product) {
    this.products.push(product);
    this.totalSum += product.price;
    console.log("До замовлення додано товар: " + product.getInfo());
};

// ------------------------------------------------------------
// Customer — ім'я, список замовлень, метод перегляду замовлень
// ------------------------------------------------------------
function Customer(name) {
    Entity.call(this, name);
    this.orders = [];
}

Customer.prototype = Object.create(Entity.prototype);
Customer.prototype.constructor = Customer;

Customer.prototype.addOrder = function (order) {
    this.orders.push(order);
    console.log("Клієнт " + this.name + " оформив замовлення на суму " + order.totalSum + " грн");
};

Customer.prototype.viewOrders = function () {
    console.log("Замовлення клієнта: " + this.name);

    if (this.orders.length === 0) {
        console.log("  Замовлень немає");
        return;
    }

    this.orders.forEach((order, index) => {
        const productNames = order.products.map(function (product) {
            return product.name;
        }).join(", ");

        console.log("  Замовлення " + (index + 1) + ": " + productNames + " | Сума: " + order.totalSum + " грн");
    });
};

// ------------------------------------------------------------
// Тестові об'єкти та демонстрація роботи методів
// ------------------------------------------------------------
const product1 = new Product("Ноутбук", 32000, "Електроніка");
const product2 = new Product("Мишка", 800, "Електроніка");
const product3 = new Product("Книга JavaScript", 650, "Книги");
const product4 = new Product("Навушники", 1500, "Електроніка");

const customer1 = new Customer("Олена Петренко");
const customer2 = new Customer("Максим Коваленко");

const order1 = new Order();
const order2 = new Order();
const order3 = new Order();

console.log("--- Додавання товарів до замовлень ---");
order1.addProduct(product1);
order1.addProduct(product2);
order2.addProduct(product3);
order2.addProduct(product4);
order3.addProduct(product2);
order3.addProduct(product3);

console.log("--- Оформлення замовлень ---");
customer1.addOrder(order1);
customer1.addOrder(order2);
customer2.addOrder(order3);

console.log("--- Перегляд замовлень ---");
customer1.viewOrders();
customer2.viewOrders();

console.log("--- Перевірка даних ---");
console.log("Товар: " + product1.getInfo());
console.log("Кількість товарів у замовленні 1: " + order1.products.length);
console.log("Загальна сума замовлення 1: " + order1.totalSum + " грн");
console.log("customer1 instanceof Customer:", customer1 instanceof Customer);
console.log("customer1 instanceof Entity:", customer1 instanceof Entity);
console.log("product1 instanceof Product:", product1 instanceof Product);
console.log("product1 instanceof Entity:", product1 instanceof Entity);
