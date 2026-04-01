import React from 'react'

const TaskListNumber = ({data}) => {
    // console.log(data);
  return (
    <div className='flex justify-around gap-5 mt-10'>
        <div className='py-6 px-9 rounded-xl bg-blue-900 w-[45%]'>
            <h2 className='text-3xl font-semibold'>{data.taskNumbers.new} </h2>
            <h3 className='text-xl font-medium'>New Task</h3>
        </div>
        <div className='py-6 px-9 rounded-xl bg-green-900 w-[45%]'>
            <h2 className='text-3xl font-semibold'>{data.taskNumbers.completed}  </h2>
            <h3 className='text-xl font-medium'>Completed</h3>
        </div>
        <div className='py-6 px-9 rounded-xl bg-yellow-900 w-[45%]'>
            <h2 className='text-3xl font-semibold'>{data.taskNumbers.active}  </h2>
            <h3 className='text-xl font-medium'>Accepted</h3>
        </div>
        <div className='py-6 px-9 rounded-xl bg-red-900 w-[45%]'>
            <h2 className='text-3xl font-semibold'>{data.taskNumbers.failed} </h2>
            <h3 className='text-xl font-medium'>Failed</h3>
        </div>
     
    </div>
  )
}

export default TaskListNumber
