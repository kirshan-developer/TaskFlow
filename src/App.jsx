import React, { useContext, useEffect, useState } from 'react'
import LoginPage from './Components/Login'
import EmployeePanel from './Components/EmployeePanel'
import AdminDashboard from './Components/AdminDashboard'
import { getlocalStorage, setlocalStorage } from './Utils/LocalStorag'
import { AuthContext, } from './Context/AuthContext'
function App() {

  const [User, setUser] = useState(null);
  const [loggedInEmployee, setLoggedInEmployee] = useState(null)
  const { UserData } = useContext(AuthContext);







  // refresh par login wapas laye

  useEffect(() => {
    const loggedIn = JSON.parse(localStorage.getItem('loggedInUser') || 'null')
    if (!loggedIn || !UserData) return
      if(loggedIn.role === 'admin'){
        setUser('admin')
      }
      if(loggedIn.role === 'employee'){
        setUser('employee');
        const UserEmployee = UserData?.Employee?.find((e) => e.id === loggedIn.id)

        setLoggedInEmployee(UserEmployee || null);
      }
    
  }, [UserData])

  // login hone wale employee ka poora data nikalo

  useEffect(() => {
    const loginEmp = JSON.parse(localStorage.getItem('loggedInUser') || '[]')
    if (UserData && loginEmp?.role?.toLowerCase() === 'employee') {

      const emp = UserData?.Employee?.find((e) => e.id === loginEmp.id)


      setLoggedInEmployee(emp)

    }
  }, [UserData])
 
  console.log(User);
  






  const HandlLogin = (email, password) => {
    const admin = UserData?.Admin
    const employees = UserData?.Employee || []


    if (admin && email === admin.email && password === admin.password) {
      setUser('admin')
      localStorage.setItem("loggedInUser", JSON.stringify({ role: 'admin', id: admin.id }))
      return
    }

    const employee = employees?.find(
      (e) => email === e.email && password === e.password)


    if (employee) {
      setUser('employee')
      setLoggedInEmployee(employee)
      localStorage.setItem("loggedInUser", JSON.stringify({ role: 'employee', id: employee.id }));
    }


    else {
      alert('Email ya Password galt hai ');
    }

  }



  return (
    <div id='App' className='  w-[100%] overflow-x-hidden h-screen bg-gray-800 text-white'>
      {!User && <LoginPage HandlLogin={HandlLogin} /> }

          {User === "admin" && (
          <AdminDashboard changeUser={setUser}/>
     
        )}

     {User == "employee" && loggedInEmployee && (
      <EmployeePanel 
      changeUser={setUser}  Data={loggedInEmployee} 
      />
    )}

    </div>
  )
}

export default App