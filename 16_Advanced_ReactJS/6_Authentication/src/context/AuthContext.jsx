import { createContext, useContext, useState } from "react"


const AuthContext = createContext()
export const AuthContextProvider = ({children}) => {
    //Auth functions (sigin, singup, logout)

    //session state(user-info, sign-in state)
    const [session, setSession] = useState(undefined)
    return (
        <AuthContext.Provider value = {{session}}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = ()=>{
    return useContext(AuthContext)
}