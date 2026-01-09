// order section

// <h2 class="order-title">Your order</h2>
//             <div id="order-items">
//                 <div class="order-item">
//                     <div class="order-item-left">
//                         <span class="order-item-name">Pizza</span>
//                         <button class="remove-btn">remove</button>
//                     </div>
//                     <span class="order-item-price">$14</span>
//                 </div>
//             </div>
            
//             <div class="total-container">
//                 <h3>Total price:</h3>
//                 <h3 id="total-price">$14</h3>
//             </div>
            
//             <button id="complete-order-btn" class="complete-btn">Complete order</button>

import { menuArray } from "./data.js";

const menuArea = document.getElementById('menu-container') 

function menuList(){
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