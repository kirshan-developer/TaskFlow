import React from 'react'
import Header from '../Other/Header'
import CreateTask from '../Other/CreateTask'
import AllTask from '../Other/AllTask'

function AdminDashboard(props) {
//    console.log(props);
   
    return (
        <div className=' min-h-[100vh] w-screen  p-3 text-white bg-[#222]'>
            <Header changeUser={props.changeUser} />
          <CreateTask/>
          <AllTask/>
        </div>
    )
}

export default AdminDashboard