
type Pizza = {
    id:number
    name:string 
    price:number

}



type Order = {
    id: number
    pizza: Pizza 
    status: "completed" |"pending" | "delivered"
}
let nextPizzaId = 1

const menu:Pizza[] = [
    {id:nextPizzaId++,name: "Marina ", price:800},
    {id:nextPizzaId++,name:"bread", price:900},
    {id:nextPizzaId++,name:"fufu", price:100}

]

let cashInRegister = 100
const  orderQueue :Order[]= []

let nextOrderId = 1


function addMorePizza(pizzaObj:Pizza):void {
    pizzaObj.id =nextPizzaId++
    menu.push(pizzaObj)
}

function placeOrder(pizzaName:string):Order | undefined{
    const selectedPizza = menu.find(pizzaObj => pizzaObj.name === pizzaName) 

    if(!selectedPizza){
        console.error(` their is an error in the code ${pizzaName} does not exist in the menu` )
        return 
    }
    cashInRegister += selectedPizza?.price
    const newOrder:Order = { id : nextOrderId ++,  pizza : selectedPizza, status: 'completed' }
    orderQueue.push(newOrder)
    return newOrder
}

function completeOrder(orderId:number): Order | undefined{
    const order = orderQueue.find(order => order.id === orderId )
    if(!order){
        console.error(`their is no ${orderId}`)
        return
    }
    order.status= 'completed'
    return order

}

function getPizzaDetails(identifier:string | number): Pizza | undefined{
    if(typeof identifier === "string" ){
        return menu.find(pizza => pizza.name.toLowerCase() === identifier.toLowerCase())
    } else {
        return menu.find(pizza => pizza.id === identifier)
    }

    // we can add return type to this 


}
addMorePizza({id:nextPizzaId++,name:"chicken peeper pizza ", price:12})
addMorePizza({id:nextPizzaId++,name:"Turkey peeper pizza ", price:12})
addMorePizza({id:nextPizzaId++,name:"Beef peeper pizza ", price:12})
addMorePizza({id:nextPizzaId++,name:"Mutton peeper pizza ", price:12})
addMorePizza({id:nextPizzaId++,name:"Roated Chicken peeper pizza ", price:12})
addMorePizza({id:nextPizzaId++,name:"Fried Beef pizza ", price:12})

placeOrder('chicken peeper pizza')
completeOrder(1)

console.log("menu", menu)
console.log("cash in register", cashInRegister)
console.log("Order Queue ", orderQueue)
console.log("menu", menu)


console.log(getPizzaDetails(5))





