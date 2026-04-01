import React, { useState } from 'react'

const Login = ({handelLogin}) => {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    // console.log(e);
    // console.log("Form Submit hogaya hai..!");
    // console.log("Email is: ",email);
    // console.log("Password is: ",password);
    handelLogin(email,password);
    setEmail("");
    setPassword("");
  }

  return (
    <div className='flex items-center justify-center h-screen w-screen'>
      <div className='border-2 p-20 border-emerald-700 mt-5 rounded-2xl'>
        <form onSubmit={(e)=>{
          submitHandler(e)
        }} className=' flex flex-col items-center justify-center '>
            <input required value={email} onChange={(e)=>{
              setEmail(e.target.value);
            }} className='border-2 border-emerald-600 rounded-full px-5 py-3 text-xl text-white outline-none bg-transparent placeholder:text-gray-400' type="email" placeholder='Enter your email' />
            <input required value={password} onChange={(e)=>{
              setPassword(e.target.value);
            }} className='border-2 border-emerald-600 rounded-full px-5 py-3 text-xl text-white outline-none bg-transparent placeholder:text-gray-400 mt-5' type="password" placeholder='Enter password' />
            <button className='border-2 bg-emerald-600 rounded-full px-5 py-3 text-xl text-white outline-none border-none placeholder:text-white mt-5' >Login</button>
        </form>
      </div>
    </div>
  )
}

export default Login
