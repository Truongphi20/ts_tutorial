const menu = [
    { name: "Margherita", price: 8 },
    { name: "Pepperoni", price: 10 },
    { name: "Hawaiian", price: 10 },
    { name: "Veggie", price: 9 },
]

const cashInRegister = 100
const orderQueue = []
const nextOrderId = 0

function addNewPizza(newPizza)
{
    menu.push(newPizza)
}

function placeOrder(pizzaName)
{
    const orderPizza = menu.find(pizza => pizza.name == pizzaName)
    cashInRegister += orderPizza.price
    const newOrder = {id: nextOrderId+1, pizza: orderPizza, status: "ordered"}
    orderQueue.push(newOrder)

    return newOrder
}

/**
 * Challenge: write another utility function, completeOrder, that takes an orderId as a parameter
 * finds the correct order in the orderQueue, and marks its status as "completed". For good measure,
 * return the found order from the function.
 * 
 * Note: you'll need to ensure that we're adding IDs to our orders when we create new orders. You can use a global `nextOrderId` variable and increment it every time a new order is created to simulate real IDs being managed for us by a database.
 */


function completeOrder(orderID)
{
    const item = orderQueue.find(pizza => pizza.id === orderID)
    item.status = "completed"

    return item
}


addNewPizza({ name: "Chicken Bacon Ranch", cost: 12 })
addNewPizza({ name: "BBQ Chicken", cost: 12 })
addNewPizza({ name: "Spicy Sausage", cost: 11 })

placeOrder("Chicken Bacon Ranch")
completeOrder("1")

console.log("Menu:", menu)
console.log("Cash in register:", cashInRegister)
console.log("Order queue:", orderQueue)