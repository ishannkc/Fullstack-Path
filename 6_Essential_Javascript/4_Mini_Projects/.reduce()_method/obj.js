// .reduce() with objects
    //this is where the second parameter actually comes in place, 
    // the second paramter overrides the default value/initial value of the first paramter of the function(inside the method)

import { itemsBoughtArr } from "./data.js";

function calculateTotalCost(itemsBoughtArr){
/*
Challenge:
1. Use the reduce method to calculate the total 
   cost of items which have been bought.
*/
 const total = itemsBoughtArr.reduce(function(total, currentItem){
    return total+currentItem.priceUSD
 },0) //the second paramter is 0, which will override the initial value for the first parameter of the function, i.e total = 0(initially)
            //so when starting off, total will be 0, and the currentItem will become the first element in the object
            // the total isn't able to access the objects in the array so we are doing this

return total
}
console.log(calculateTotalCost(itemsBoughtArr))