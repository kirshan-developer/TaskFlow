import React from 'react'
import ActiveTask from '../TaskList/ActiveTask'
import NewTask from '../TaskList/NewTask'
import FailedTask from '../TaskList/FailedTask'
import CompletedTask from '../TaskList/CompletedTask'
import Task from './Task'

function TaskPanel(data) {
   const Tasks = data?.Data?.tasks
  
  return (
    <div>
      <div id='shrink' className="w-full overflow-x-auto mt-12 flex justify-center items-center gap-8  h-70 flex-shrink-0 ">
      {data?.Data?.tasks?.map((e , index) =>{
        if(e.active){
         return <ActiveTask key={e.id ?? index}  Tasks={e}/>
        }
        if(e.failed){
         return <FailedTask key={e.id ?? index} Tasks={e}/>
        }
        if(e.newTask){
         return <NewTask key={e.id ?? index} Tasks={e}/>
        }
        if(e.completed){
         return <CompletedTask key={e.id ?? index} Tasks={e} />
        }

      })}
       
      
      </div>
    </div>
  )
}

export default TaskPanel