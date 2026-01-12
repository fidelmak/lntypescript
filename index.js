"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const menu = [
    { name: "Marina ", price: 800 },
    { name: "bread", price: 900 },
    { name: "fufu", price: 100 }
];
let cashInRegister = 100;
let orderQueue = [];
const nextOrderId = 1;
function addMorePizza(pizzaObj) {
    menu.push(pizzaObj);
}
function placeOrder(pizzaName) {
    const selectedPizza = menu.find(pizzaObj => pizzaObj.name === pizzaName);
    cashInRegister += selectedPizza?.price;
    const newOrder = { id: nextOrderId++, pizza: selectedPizza, status: "ordered" };
    orderQueue.push(newOrder);
    return newOrder;
}
function completeOrder(orderId) {
    const order = orderQueue.find(order => order.id === orderId);
    return order;
}
addMorePizza({ name: "chicken pepper pizza ", price: 12 });
addMorePizza({ name: "Turkey pepper pizza ", price: 12 });
addMorePizza({ name: "Beef pepper pizza ", price: 12 });
addMorePizza({ name: "Mutton pepper pizza ", price: 12 });
addMorePizza({ name: "Roated Chicken peeper pizza ", price: 12 });
addMorePizza({ name: "Fried Beef pizza ", price: 12 });
placeOrder('chicken peeper pizza');
completeOrder(1);
console.log("menu", menu);
console.log("cash in register", cashInRegister);
console.log("Order Queue ", orderQueue);
console.log("menu", menu);
//# sourceMappingURL=index.js.map