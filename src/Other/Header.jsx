import React from 'react'

function Header(user) {
  // console.log(user.changeUser);
  
  const EmpName = user?.Data?.firstName
  
 // LogOut wala fecture 
const logOutUser = ()=>{
localStorage.setItem('loggedInUser' , '');
user.changeUser('')
  }
  
  return (
    <div className='flex items-end justify-between p-10'>
        <p> <span className='text-2xl font-medium text-white font-serif'>Hey Welcome </span> <br/> <span className='text-5xl font-bold text-white font-serif'> {EmpName}</span> </p>
        <button onClick={()=> logOutUser()} className='bg-red-400 px-5 py-2 active:scale-90 cursor-pointer rounded  text-white text-xl font-medium'>Log Out </button>
    </div>
  )
}

export default Header