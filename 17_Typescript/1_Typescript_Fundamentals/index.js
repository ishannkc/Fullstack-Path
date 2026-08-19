const menu = [
    { name: "Margherita", price: 8 },
    { name: "Pepperoni", price: 10 },
    { name: "Hawaiian", price: 10 },
    { name: "Veggie", price: 9 },
]

const cashInRegister = 100
const orderQueue = []

function addNewPizza(pizzaObj) {
    menu.push(pizzaObj)
}

function placeOrder(pizzaName) {
      nextOrderId++
    const selectedPizza = menu.find(pizzaObj => pizzaObj.name === pizzaName)
    cashInRegister += selectedPizza.price
    const newOrder = { pizza: selectedPizza, status: "ordered", orderId: nextOrderId }
    orderQueue.push(newOrder)
    return newOrder
}

let nextOrderId = 0

/**
 * Challenge: write another utility function, completeOrder, that takes an orderId as a parameter
 * finds the correct order in the orderQueue, and marks its status as "completed". For good measure,
 * return the found order from the function.
 * 
 * Note: you'll need to ensure that we're adding IDs to our orders when we create new orders. You can use a global `nextOrderId` variable and increment it every time a new order is created to simulate real IDs being managed for us by a database.
 */

function completeOrder(orderId){
  
    const correctOrder = orderQueue.find(orderObj =>
        orderObj.orderId === orderId
     )
     correctOrder.status = 'completed'

     return correctOrder
}

addNewPizza({name: 'MPisa', price: 12})
addNewPizza({name: 'Pizza2', price: 7})
addNewPizza({name: 'Pizza3', price: 10})

placeOrder('Mpisa')
completeOrder('1')

console.log("Menu: ", menu)
console.log("Cash in register: ", cashInRegister)
console.log("Order queue: ", orderQueue)

// lots of type error that can crash our app in production, so using typescript it can be easy and secure