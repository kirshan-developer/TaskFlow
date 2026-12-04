import React from 'react'
import Header from '../Other/Header'
import Task from '../Other/Task'
import TaskPanel from '../Other/TaskPanel'

function EmployeePanel(data ) {
  const elem = data?.Data;
  // console.log(data);
  
  return (
    <div className='bg-[#1c1c1c] h-screen'>
        <Header   changeUser={data.changeUser}  Data={elem} />
        <Task Data={elem} />
        <TaskPanel  Data={elem} />
    </div>
  )
}

export default EmployeePanel