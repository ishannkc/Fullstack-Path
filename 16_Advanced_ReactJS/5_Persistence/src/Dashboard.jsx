import supabase from './supabase-client';
import { useEffect, useState } from 'react';

function Dashboard() {

  /** 
Challenge: 
* 1. Import useState and create a new state variable, 'metrics', with a
	   corresponding setter function, and initialise it as an empty array.
* 2. Use the try...catch syntax in the 'fetchMetrics' function and execute 
		 the Supabase request.
* 3. If there's an 'error', throws this error.
* 4. After this if statement, log the 'data' variable to the console and 
	   use the setter function to store the 'data' variable in the 'metrics' state.
* 5. Catch the 'error' and log it to the console with a custom message.
* 6. Save (Cmd/Ctrl + s).
*/

    const [metrics, setMetrics] = useState([])
  useEffect(() => {
    fetchMetrics()
  }, []);
	
	async function fetchMetrics() {
        try{
            const { data, error } = await supabase
              .from('sales_deals')
              .select(
                `
                name,
                value.sum()
                `,
              )
              if(error){
                throw error 
              }
              console.log(data)
              setMetrics(data)
        }catch(err){
            console.log(err)
        }
  }

  return (
    <div className="dashboard-wrapper">
      <div className="chart-container">
        <h2>Total Sales This Quarter ($)</h2>
      </div>
    </div>
  );
}


export default Dashboard;