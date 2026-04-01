import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {
  const [authData,setUserData] = useContext(AuthContext);
  // console.log(setUserData);
  // console.log( "aUTH DATA YE H" ,authData);
  // const authData = userData.employees
  // console.log(authData.employeesData);
  return (
    <div className='bg-[#1C1C1C] p-5 mt-5 rounded'>
      <div className='bg-red-700 py-2 px-4 flex justify-between rounded mb-3'>
<h2 className='w-1/5 text-white'>Employee Name</h2>
        <h3 className='w-1/5 font-medium text-lg'>New Task</h3>
        <h5 className='w-1/5 font-medium text-lg'>Active Task</h5>
        <h5 className='w-1/5 font-medium text-lg'>Completed Task</h5>
        <h5 className='w-1/5 font-medium text-lg'>Failed Task</h5>
      </div>
      <div className='overflow-auto'>
        
        {authData?.map(function(elem,idx) {
         return <>
          <div key={idx} className='bg-gray-800 border-2 border-emerald-500  py-2 px-4 flex justify-between rounded mb-3'>
<h2 className='w-1/5 text-white'>{elem.firstName}</h2>
        <h3 className='w-1/5 font-medium text-lg text-white'>{elem.taskNumbers.new}</h3>
        <h5 className='w-1/5 font-medium text-lg text-white'>{elem.taskNumbers.active}</h5>
        <h5 className='w-1/5 font-medium text-lg text-white'>{elem.taskNumbers.completed}</h5>
        <h5 className='w-1/5 font-medium text-lg text-white'>{elem.taskNumbers.failed}</h5>
      </div>
         </>
      })}
      </div>
      
      
    </div>
  )
}

export default AllTask
