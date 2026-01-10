import { menuArray } from "./data.js";

const menuArea = document.getElementById('menu-container') 
const orderArea = document.getElementById('order-section')

document.addEventListener('click', function(e){
    if(e.target.dataset.id){
        handleOrderList(e.target.dataset.id)
    } else if(e.target.dataset.remove){
        removeOrderList(e.target.dataset.remove)
    }
})

let finalOrderList = []

function handleOrderList(menuId){
    const targetOrderList = menuArray.find(function(order){
        return order.id === Number(menuId)
    })
   finalOrderList.push(targetOrderList)
    renderOrder()
}
function removeOrderList(orderId){
    finalOrderList = finalOrderList.filter(order=>{
        return order.id !== Number(orderId) //will remove if id matches
    })
    renderOrder()
}

function menuList(){
    //get menuListItems
    const menuItems = menuArray.map(menu => 
         `
            <div class="menu-item">
                <span class="item-emoji">${menu.emoji}</span>
                <div class="item-info">
                    <h3>${menu.name}</h3>
                    <p class="ingredients">${menu.ingredients}</p>
                    <p class="price">$ ${menu.price}</p>
                </div>
                <button class="add-btn" data-id="${menu.id}">+</button>
            </div>  
     `
    ).join(' ')
    return menuItems
}


function renderMenu(){
    menuArea.innerHTML = menuList()
}
renderMenu()

function renderOrder(){
    let finalOrderHtml = `
                        <h2 class="order-title">Your order</h2>
    `

        finalOrderList.forEach(function(orders){
         finalOrderHtml += `
        
            <div class="order-items">
                <div class="order-item">
                    <div class="order-item-left">
                        <span class="order-item-name">${orders.name}</span>
                        <button class="remove-btn" data-remove = "${orders.id}">remove</button>
                    </div>
                    <span class="order-item-price">$ ${orders.price}</span>
                 </div>
             </div>
            
            `
    })
    //calculate total
    let total = 0
    finalOrderList.forEach(order=>{
        total += order.price
    })

   finalOrderHtml +=`
    
                 <div class="total-container">
                 <h3>Total price:</h3>
                  <h3 id="total-price">$ ${total}</h3>
            </div>
            
             <button id="complete-order-btn" class="complete-btn">Complete order</button>
    `
    orderArea.innerHTML =finalOrderHtml 
}


