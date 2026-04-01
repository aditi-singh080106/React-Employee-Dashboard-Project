import React from 'react'
import { setLocalStorage } from '../../utils/LocalStorage'

const Header = (props) => {

  const logoutUser = () => {
      localStorage.setItem('loggedInUser','');
      // console.log(props.changedUser);
      props.changedUser('');
      // window.location.reload();
  }
  return (
    <div className='flex items-end justify-between'>
      <h1 className='text-2xl'>Hello <br /> <span className='text-3xl font-semibold'>username 👋</span></h1>
      <button onClick={logoutUser} className='bg-red-600 px-5 py-3 rounded-2xl text-lg font-medium'>Logout</button>
    </div>
  )
}

export default Header
