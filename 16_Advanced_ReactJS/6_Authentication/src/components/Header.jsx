import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Header() {

  /**
Challenge:
* 1) Destructure "users' from the "useAuth" hook
* 2) Find the current users's profile by using the .find() method on the "users" array 
* 3) Match the user's id with session.user.id
* 4) Store the result in a "currentUser" variable
* 5) Log the "currentUser" variable to the console and log in to test
     Hint: Consider what is required to prevent an error if session hasn't 
     loaded yet
*/

  const {signOut, session,users} = useAuth()
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const currentUser = users.find((u)=> u.id === session?.user?.id)
  console.log(currentUser)

    const accountTypeMap =  {
      rep: 'Sales Representative',
      admin: 'Admin',
      manager: 'Manager'
    }

      const displayAccountType = currentUser?.account_type ? accountTypeMap[currentUser.account_type] : ' '

  async function handleSignOut(e){
    e.preventDefault()

    const {success, error} = await signOut()

    if(success){
        navigate('/signin')
    } else {
        setError(error.message)
    }
  }
    
    return (
    <>
      <header role="banner" aria-label="Dashboard header">
        <div
          className="header-email"
          role="navigation"
          aria-label="User account navigation"
        >
            <h2>
              <span className="sr-only">Logged in as: </span>
              {session?.user?.email} ({displayAccountType})
            </h2>
          {error && (
            <div className="error-message" id="signout-error" role="role">
              {error}
            </div>
          )}
          <button aria-label="Sign out of your account" onClick={handleSignOut}>
            Sign out
          </button>
        </div>
        <h1>
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ marginRight: '8px' }}
            aria-hidden="true"
            role="img"
            aria-label="Dashboard icon"
          >
            <path
              d="M12 2v8M12 14v8M4.93 4.93l5.66 5.66M13.41 13.41l5.66 5.66M2 12h8M14 12h8M4.93 19.07l5.66-5.66M13.41 10.59l5.66-5.66"
              stroke="#29d952"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
          <span>Sales Team Dashboard</span>
        </h1>
      </header>
    </>
  );
};

export default Header;