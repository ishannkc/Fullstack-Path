/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/


const inputEl = document.getElementById('input-el')

const lengthEl = document.getElementById('length-el')
const volumeEl = document.getElementById('volume-el')
const massEl = document.getElementById('mass-el')
const btnEl = document.getElementById('btn-el')



function MeterNFeet(value){
   let meter =  (value* 3.281).toFixed(3)
   lengthEl.innerHTML = `${value} meters = ${meter} feet | `
   let feet = (value / 3.281).toFixed(3)
   lengthEl.innerHTML += `${value} feet = ${feet} meters`
}
function LitersNGallons(value){
    let liters = (value * 0.264).toFixed(3)
   volumeEl.innerHTML = `${value} liters = ${liters} gallons | `
   let gallons = (value / 0.264).toFixed(3)
   volumeEl.innerHTML += `${value} gallons = ${gallons} liters`
}
function KilogramsNPounds(value){
    let kilograms = (value*2.204).toFixed(3)
    massEl.innerHTML = `${value} kilograms = ${kilograms} pounds | `
    let pounds = (value/2.204).toFixed(3)
    massEl.innerHTML += `${value} pounds = ${pounds} kilograms`
}
btnEl.addEventListener("click", function(){
let inputValue = Number(inputEl.value)
   MeterNFeet(inputValue)
   LitersNGallons(inputValue)
   KilogramsNPounds(inputValue)
})


