import React from "react"

export default function App() {

    /**
   * Challenge: get the password from the form too and log
   * it to the console to be sure it came in correctly.
   */
  
    function signUp(formData){
    

        

            // submit to backend

        const email = formData.get('email')
        console.log(email)
        const password = formData.get('password')
        console.log(password)
        
    }

 
    return (
    <section>
      <h1>Signup form</h1>
      <form action={signUp}>
        <label htmlFor="email">Email:</label>
        <input id="email" type="email" name="email" placeholder="joe@schmoe.com" />
        <br />
        <label htmlFor="password">Password: </label>
            <input id = 'password' type="password" name="password" placeholder="Hello123" />
        
            <button>Submit</button>
      </form>
    </section>
  )
}
