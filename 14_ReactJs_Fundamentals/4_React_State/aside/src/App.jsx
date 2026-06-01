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
        <input id="email" defaultValue="joe@schmoe.com" type="email" name="email" placeholder="joe@schmoe.com" />

        <label htmlFor="password">Password:</label>
        <input id="password" defaultValue="password123" type="password" name="password" />

        <label htmlFor="description">Description:</label>
        <textarea id="description" name="description" defaultValue="This is a description"></textarea>

        <fieldset>
          <legend>Employment Status:</legend>
          <label>
            <input type="radio" name="employmentStatus" />
            Unemployed
        </label>
          <label>
            <input type="radio" name="employmentStatus" />
            Part-time
        </label>
          <label>
            <input type="radio" name="employmentStatus" />
            Full-time
        </label>
        </fieldset>



        <button>Submit</button>

      </form>
    </section>
  )
}
