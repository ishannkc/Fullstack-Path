const modal = document.getElementById('modal')
const modalCloseBtn = document.getElementById('modal-close-btn')

setTimeout(function(){
    modal.style.display = 'inline'
}, 1500)

modalCloseBtn.addEventListener('click', function(){
    modal.style.display = 'none'
})

/*
Challenge:
1. Take control of the form element. 
2. Add an eventListener to the form to listen for a
   "submit" event.
3. When a user clicks "accept", prevent the default
   behaviour that triggers the refresh.
4. Log out "form submitted".
*/  

const consentForm = document.getElementById('consent-form')
                            //accept type is submit, will only refresh for submit not decline
consentForm.addEventListener('submit', function(e){ //e = event, here we're using event as a parameter as a function for type submit
 e.preventDefault() //preventDefault() prevents the default behaviour of the selected event type i.e. submit here
                    // initially, the form was being refreshed and the input fields were automatically cleared out, it has prevented that from happening
        console.log("Form submitted")
})  
