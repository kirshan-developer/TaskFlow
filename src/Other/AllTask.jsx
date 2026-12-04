import React, { useContext } from 'react'
import { AuthContext } from '../Context/AuthContext'

function AllTask() {
    // const [userData, setuserData] = useState()
    const Data = useContext(AuthContext)
     const userData = Data?.UserData?.Employee
    
    
  return (
    <div  id='ALLtask' className=" bg-[#1c1c1c] mt-2  p-2 w-[100%]   rounded ">
         
        <div className="bg-emerald-500 text-xl font-serif font-bold mb-3 py-2 px-4 flex justify-around rounded" >
            <h1 className='text-[#333]'>Employees</h1>
            <h3>Active</h3>
            <h3>Completed </h3>
            <h3> newTask</h3>
            <h3> Failed</h3>

        </div>
      {userData?.map((elem , index)=>{
        
        
        return   <div key={index} className=" felx justify-between   border-2 border-emerald-900  items-center text-center mb-3 py-2 px-4 flex justify-around text-white rounded" >
            <h1  className='text-center text-xl text-emerald-400  items-center justify-around flex ' >{elem?.firstName}</h1>
            <h3 className='text-center text-xl text-blue-700 items-center justify-around flex '>{elem?.taskNumbers?.active}</h3>
            <h3  className='text-center text-xl text-white  justify-around flex '>{elem?.taskNumbers?.completed}</h3>
            <h3  className='text-center text-xl text-yellow-400  justify-around flex '>{elem?.taskNumbers?.newTask}</h3>
            <h3  className='text-center text-xl text-red-400  justify-around flex '>{elem?.taskNumbers?.failed}</h3>
        </div>
       
      })}
    </div>
    
  )
}

export default AllTask