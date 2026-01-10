import { menuArray } from "./data.js";

const menuArea = document.getElementById('menu-container') 
const orderArea = document.getElementById('order-section')


document.addEventListener('click', function(e){
    if(e.target.dataset.id){
        handleOrderList(e.target.dataset.id)
    } else if(e.target.dataset.remove){
        removeOrderList(e.target.dataset.remove)
    } else if(e.target.id === 'complete-order-btn'){
        document.getElementById('payment-modal').innerHTML = getPaymentDetails()
        document.getElementById('payment-modal').classList.remove('hidden')
    }
})

document.addEventListener('submit', function(e){
    if(e.target.id === 'payment-form'){
    e.preventDefault()// prevent refreshing

    document.getElementById('payment-modal').classList.add('hidden')

    orderArea.innerHTML = ''


    const paymentData = new FormData(e.target) //inbuilt-constructor
    const name = paymentData.get('fullName')
    const successMsg = document.getElementById('success-msg')
    successMsg.innerHTML = `Thanks, ${name} ! Your order is on its way!`
        successMsg.classList.remove('hidden')
        
        //clear for next order
        finalOrderList = []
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

function getPaymentDetails(){
        return `
        <div class="modal-content">
                <h2>Enter card details</h2>
                <form id="payment-form">
                    <input type="text" name ="fullName" placeholder="Enter your name" required>

                    <input 
                    type="text" placeholder="Enter card number" maxlength = "16"  
                    oninput = "this.value = this.value.replace(/[^0-9]/g, '')"
                    
                    required  >

                    <input type="password" placeholder="Enter CVV" required maxlength=3
                    oninput = "this.value = this.value.replace(/[^0-9]/g, '')">
                    <button id = "pay-btn" type="submit" class="pay-btn">Pay</button>
                </form>
            </div>
    `
 }





