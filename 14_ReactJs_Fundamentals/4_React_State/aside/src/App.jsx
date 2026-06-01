import React from "react"

export default function App() {
  
    function handleSubmit(e){
        e.preventDefault()

        const formEl = e.currentTarget 
        const formData = new FormData(formEl)

            // submit to backend

        const email = formData.get('email')
        console.log(email)
        formEl.reset()
    }

 
    return (
    <section>
      <h1>Signup form</h1>
      <form onSubmit={handleSubmit} type = 'post'>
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
