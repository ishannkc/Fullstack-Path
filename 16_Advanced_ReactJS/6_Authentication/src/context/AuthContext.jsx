import { createContext, useContext, useEffect, useState } from "react"
import supabase from "../supabase-client"


const AuthContext = createContext()
export const AuthContextProvider = ({children}) => {
    //session state(user-info, sign-in state)
    const [session, setSession] = useState(undefined)

    useEffect(()=>{
          //1) Check on 1st render for a session (getSession())

        async function getInitialSession(){
            try{
                    const {data ,error} = await supabase.auth.getSession()
                    if(error){
                        throw error
                    }
                    console.log(data.session)
                    setSession(data.session)
            } catch(error){
                console.log(error)
            }
        }   

        getInitialSession()

          //2) Listen for changes in auth state

          supabase.auth.onAuthStateChange((_event, session)=>{
                setSession(session)
                console.log('Session changed', session)
          })    
    },[])



  

    //Auth functions (sigin, singup, logout)

    return (
        <AuthContext.Provider value = {{session}}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = ()=>{
    return useContext(AuthContext)
}