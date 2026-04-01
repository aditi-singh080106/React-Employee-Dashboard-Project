import React, {useContext, useEffect, useState} from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
// import { getLocalStorage, setLocalStorage } from './utils/LocalStorage'
import { AuthContext } from './context/AuthProvider'
const App = () => {

  const [userData,setUserData] = useContext(AuthContext);
  const [user,setUser] = useState(null);
  const [loggedInUserData,setLoggedInUserData] = useState(null);

  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser');
    // console.log(loggedInUser);
    if(loggedInUser){
      console.log("User logged in hai...!");
      const userData = JSON.parse(loggedInUser);
      // console.log(userData);
      setUser(userData.role);
      setLoggedInUserData(userData.data);
    }
  },[]);



  const handelLogin = (email,password) => {
    // console.log(email,password);
    if(email=="a@c.com" && password =="123"){
        setUser('admin');
        setLoggedInUserData('admin');
        localStorage.setItem('loggedInUser',JSON.stringify({role:'admin'}));
    }
    else if(userData){
      const employee = userData.find((e) => email == e.email && e.password == password);
      if(employee){
        setUser("employee");
        setLoggedInUserData(employee);
        // console.log(employee,'---------------------------------')
        localStorage.setItem('loggedInUser',JSON.stringify({role:'employee',data:employee}));
      }    
      // console.log(user);
      // console.log(user);
    }
    else {
      alert("Enter valid Credentials!");
    }
  }

  
  // console.log(authData);
  // handelLogin(); 
  // console.log(loggedInUserData);
  return (
    <>
      {!user ? <Login handelLogin={handelLogin}/>  : '' } 
      {user=='admin'? <AdminDashboard changedUser={setUser} />:(user == 'employee' ?<EmployeeDashboard changedUser={setUser} data={loggedInUserData}/>:null)}
      
      {/* <EmployeeDashboard/> */}
      {/* <AdminDashboard/> */}
    </>
  )
}

export default App
