import React from 'react'

function Main() {

    /**
     * Challenge: Update our app so that when the user enters a
     * new ingredient and submits the form, it adds that new
     * ingredient to our list!
     */
    const [ingredients, setIngredients] = React.useState(["Chicken", "Oregano", "Tomatoes"])

    const itemList = ingredients.map(item =>{
            return <li key={item}>{item}</li>
    })

 
    function addIngredient(formData){

        console.log("Form submitted!")

        const newIngredient = formData.get("ingredient")
        // console.log(newIngredient)

        setIngredients(prev => {
            return [...prev, newIngredient]
        })
        
    }
  return (
   <main>
            <form 
                action={addIngredient}
            className="add-ingredient-form"
            >
                <input 
                    type="text"
                    placeholder="e.g. oregano"
                    aria-label="Add ingredient"
                    name = "ingredient"
                />
                <button>Add ingredient</button>
            </form>
            <ul>
               {itemList}
            </ul>
        </main>
  )
}

export default Main