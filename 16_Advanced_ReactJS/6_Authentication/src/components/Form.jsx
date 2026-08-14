import { useActionState } from 'react';
import supabase from '../supabase-client';
import { useAuth } from '../context/AuthContext';

function Form({ metrics }) {
  const {users} = useAuth()
  const [error, submitAction, isPending] = useActionState(
    async (previousState, formData) => {
      //Action logic
      const submittedName = formData.get('name')

      const user = users.find((u)=> u.name === submittedName) //check if there's a name in the db
      const newDeal = {
        user_id: user.id, //if there exists a name, we find its id
        value: formData.get('value'),
      };
      console.log(newDeal);
      //Async operation
      const {error} = await supabase.from('sales_deals')
        .insert(newDeal)

      //Return error state
        if(error){
            console.log(error)
            return new Error(`Failed to add deal`)
        }
      return null;
    },
    null // Initial state
  );
  
/**
  Challenge:
  * 1) Access the fetched user profiles through context in 'Form.jsx'
  * 2) Refactor the 'generateOptions' function to map through the 'users' array
  * 3) Save and test by logging in and using the form dropdown
       Hint: which column from the 'user_profiles' table would make the most 
       reliable unique identifier for the option's key prop?
  */

  const generateOptions = () => {
    return users.map((user) => (
      <option key={user.id} value={user.name}>
        {user.name}
      </option>
    ));
  };

  return (
    <div className="add-form-container">
      <form
        action={submitAction}
        aria-label="Add new sales deal"
        aria-describedby="form-description"
      >
        <div id="form-description" className="sr-only">
          Use this form to add a new sales deal. Select a sales rep and enter
          the amount.
        </div>

        <label htmlFor="deal-name">
          Name:
          <select
            id="deal-name"
            name="name"
            defaultValue={metrics?.[0]?.name || ''}
            aria-required="true"
            aria-invalid={error ? 'true' : 'false'}
            disabled={isPending}
          >
            {generateOptions()}
          </select>
        </label>

        <label htmlFor="deal-value">
          Amount: $
          <input
            id="deal-value"
            type="number"
            name="value"
            defaultValue={0}
            className="amount-input"
            min="0"
            step="10"
            aria-required="true"
            aria-invalid={error ? 'true' : 'false'}
            aria-label="Deal amount in dollars"
            disabled={isPending}
          />
        </label>

        <button
          type="submit"
          disabled={isPending}
          aria-busy={isPending}
        >
          {isPending ? 'Adding...' : "Add Deal"}
        </button>
      </form>

      {error && (
        <div role='alert' className="error-message">
          {error.message}
        </div>
      )}
    </div>
  );
};

export default Form;
