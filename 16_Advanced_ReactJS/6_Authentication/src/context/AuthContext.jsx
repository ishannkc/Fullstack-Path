import { createContext, useContext, useEffect, useState } from "react";
import supabase from "../supabase-client";

const AuthContext = createContext();
export const AuthContextProvider = ({ children }) => {
  //session state(user-info, sign-in state)
  const [session, setSession] = useState(undefined);
  const [users, setUsers] = useState([])

  useEffect(() => {
    //1) Check on 1st render for a session (getSession())

    async function getInitialSession() {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (error) {
          throw error;
        }
        console.log(data.session);
        setSession(data.session);
      } catch (error) {
        console.log(error);
      }
    }

    getInitialSession();

    //2) Listen for changes in auth state
    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      console.log("Session changed", session);
    });
  },[])
    
  //fetch the account type and name for setting respective permissions later on
  useEffect(()=>{
    if(!session) return
    async function fetchUsers(){
      try{
        const {data,error} = await supabase.from('user_profiles').select(
          `
          id,
          name,
          account_type
          `
        )
        if(error){
          throw error
        }
        console.log('fetch users success:',data)
        setUsers(data)
      }catch(error){
        console.error('Error fetching Users:', error)
      }
    }
    fetchUsers()
  }, [session]);

  //Auth functions (sigin, singup, logout)
  const signInUser = async (email, password) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.toLowerCase(),
        password: password,
      });
      if (error) {
        console.error("Supabase sign-in error", error.message);
        return { success: false, error: error.message };
      }
      console.log("Supabase sign in success", data);
      return { success: true, data };
    } catch (error) {
      console.error("Unexpected error during sign-in:", error.message);
      return {
        success: false,
        error: "An unexpected error occurred. Please try again.",
      };
    }
  };

  async function signUpNewUser(email, password, name, accountType){
    try{
      const {data, error} = await supabase.auth.signUp({
        email: email.toLowerCase(),
        password: password,
        options: {
          data:{
            name: name,
            account_type: accountType
          }
        }
      })
        if(error){
          console.error('Supabase sign-up error', error.message)
          return {success: false, error: error.message}
        } 
        console.log('Supabase sign up success', data)
        return {success: true, data}
    }catch(error){
      console.error("Unexpected error during sign-up:", error.message);
      return {
        success: false,
        error: "An unexpected error occurred. Please try again.",
    }
  }
}

  //Sign out
  async function signOut() {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        console.error("Supabase sign-out error", error.message);
        return { success: false, error: error.message };
      }
      console.log("Supabase sign out success");
      return { success: true };
    } catch (error) {
      console.error("Unexpected error during sign-out:", error.message);
      return {
        success: false,
        error: "An unexpected error occurred. Please try again.",
      };
    }
}

    return (
      <AuthContext.Provider value={{ session, signInUser, signOut, signUpNewUser, users }}>
        {children}
      </AuthContext.Provider>
    );
}


export const useAuth = () => {
  return useContext(AuthContext);
};
