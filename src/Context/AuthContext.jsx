import React, { createContext, useState, useEffect } from 'react'
import { getlocalStorage, setlocalStorage } from '../Utils/LocalStorag'

export const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  // localStorage.clear()

  const [UserData, setUserData] = useState() 


 
  useEffect(() => {
    if(!localStorage.getItem('Employee') || !localStorage.getItem('Admin')){

      setlocalStorage()
    }
    
    const { Employee, Admin } = getlocalStorage()
    setUserData({ Employee, Admin })
    
  }, [])


  // useEffect(() => {
  //   console.log(UserData)
  // }, [UserData])

  return (
    <AuthContext.Provider value={{ UserData, setUserData }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider