import supabase from "./supabase-client";
import { useEffect } from "react";

function Dashboard() {

  useEffect(() => {
    fetchMetrics();
  }, []);

  /** 
Challenge: 
* 1. Run the commands below in Supabase SQL editor to allow postgreSQL aggregates:
		 ALTER ROLE authenticator SET pgrst.db_aggregates_enabled = 'true';
	   NOTIFY pgrst, 'reload config';
	
* 2. Write the SQL for the ‘Total Sales this Quarter’ bar chart in the 
		 Supabase translator. Hint: SELECT the name, and combined total of each 
		 employee's deal values. CLUE: GROUP BY name
* 3. Copy the Javascript client code into the 'fetchMetrics' function
* 4. Log the response to the console and save (Cmd/Ctrl + s).
*/

  async function fetchMetrics() {
    const response = await supabase
  .from('sales_deals')
  .select(
    `
    name,
    total_sales:value.sum()
    `,
  )
  console.log(response)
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