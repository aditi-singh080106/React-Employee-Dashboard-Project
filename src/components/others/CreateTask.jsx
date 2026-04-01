import React, { useContext, useState } from 'react'
// import AuthProvider from '../../context/AuthProvider';
import { AuthContext } from '../../context/AuthProvider';
const CreateTask = () => {
    // console.log(data);
    const [userData,setuserData] = useContext(AuthContext);
    const [taskTitle,setTaskTitle] = useState('');
    const [taskDate,setTaskDate] = useState('');
    const [category,setCategory] = useState('');
    const [assignTo,setAssignTo] = useState('');
    const [taskDescription,setTaskDescription] = useState('');

    const [task,setTask] = useState({});

    const submitHandler = (e) => {
        e.preventDefault();        
        setTask({active:false,new:true,failed:false,completed:false,taskTitle,category,taskDate,taskDescription});

        // const data = JSON.parse(localStorage.getItem('employees')) ;
        const data = userData;
        // console.log(data);
        console.log(userData);

        data.forEach((elem) => {
            // console.log(elem.firstName);
            if(elem.firstName==assignTo){
                elem.tasks.push(task);
                elem.taskNumbers.new = elem.taskNumbers.new+1;
                // console.log(elem);
                localStorage.setItem('employees',JSON.stringify(data));
            }
        });
        setuserData(data);
        // console.log(data);
        
        // console.log(task);
        setTaskTitle('');
        setTaskDate('');
        setCategory('');
        setAssignTo('');
        setTaskDescription('');
    }
  return (
    <div>
      <div className=' w-full mt-5 bg-[#1C1C1C]'>
        <form onSubmit={(e)=>{
            submitHandler(e);
        }} className='flex items-start justify-between'>
            
            <div className='w-full flex items-center justify-around'>
                <div>
                    <div>
                        <h3 className='text=sm text-gray-300 mb-0.5'>Task Title</h3>
                        <input value={taskTitle} onChange={(e) => {
                            setTaskTitle(e.target.value);
                        }} className='text-sm py-1 px-2 w-100 rounded outline-none bg-transparent border' type="text" placeholder='Ex. Make a UI design ' />
                        </div>
                    <div>
                        <h3 className='text=sm text-gray-300 mb-0.5'>Date</h3>
                        <input value={taskDate} onChange={(e) => {
                            setTaskDate(e.target.value);
                        }} className='text-sm py-1 px-2 w-100 rounded outline-none bg-transparent border'  type="Date" />
                    </div>
                    <div>
                        <h3 className='text=sm text-gray-300 mb-0.5'>Asign To</h3>
                        <input value={assignTo} onChange={(e) => {
                            setAssignTo(e.target.value);
                        }} className='text-sm py-1 px-2 w-100 rounded outline-none bg-transparent border'  type="text" placeholder='Employee Name' />
                    </div>
                    <div>
                        <h3 className='text=sm text-gray-300 mb-0.5'>Category</h3>
                        <select value={category} onChange={(e) => {
                            setCategory(e.target.value);
                        }} className='text-sm py-1 px-2 w-100 rounded outline-none bg-transparent border' >
                            <option value="Designer">Designer</option>
                            <option value="Developer">Developer</option>
                            <option value="QA">Tester</option>
                            <option value="Backend Engineer">Backend Engineer</option>
                            <option value="AI Engineer">AI Engineer</option>
                        </select>
                    </div>
                </div>
                <div>
                    <div className='w-150 flex-col items-start'>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
                        <textarea value={taskDescription} onChange={(e) => {
                            setTaskDescription(e.target.value);
                        }} className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border border-gray-400' rows="10" col="30"></textarea>
                    </div>
                    <div>
                        <button className='bg-green-700 py-3 hover:bg-emerald-900 px-5 rounded text-sm mt-4 w-full'>Create Task</button>
                    </div>
                </div>
            </div>

        </form>
      </div>
    </div>
  )
}

export default CreateTask
