import React from 'react'
import Header from '../others/Header'
import TaskListNumber from '../others/TaskListNumber'
import TaskList from '../TaskList/TaskList'
const EmployeeDashboard = (props) => {
  // console.log(props);
  return (
    <div className='p-10 bg-[#1C1C1C] h-screen w-screen'>
      <Header changedUser={props.changedUser} data={props.data}/>
      <TaskListNumber data={props.data}/>
      <TaskList data={props.data}/>
      Employee Dashboard
    </div>
  )
}

export default EmployeeDashboard
