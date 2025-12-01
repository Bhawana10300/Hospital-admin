import React from 'react'
import { useAuth } from '../../Context/Authcontext'
import { Navigate, Outlet } from 'react-router-dom';
import Sidebar from './../../Layout/Sidebar';
const ProtectedRoutes = () => {
  const {user,loading}=useAuth();

  if(loading){
    return(
      <div>
        <h1>Loading</h1>
      </div>
    )
  }
if(!user){
  return (
    <>
      <Navigate to='/' replace />
    </>
  )
}


  return (
    <div>
      <div>
        {/* <Sidebar /> */}
      </div>
      <Outlet/>
    </div>
  );
}

export default ProtectedRoutes