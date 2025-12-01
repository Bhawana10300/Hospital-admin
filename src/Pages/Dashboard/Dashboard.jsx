import React from 'react'
import Sidebar from '../../Layout/Sidebar'

import DashboardHome from '../../Layout/Dashbordhome';
import Appointments from '../../Components/Sidebar/Appointment.jsx';

const Dashboard = ({children}) => {
  return (
    <>
    
    <div className='flex bg-gray-100 max-w-full z-1 top-0'>
      <Sidebar/>
    <div className='flex-1 '>
    
     {children}
    </div>
    
    </div>
    
    </>
  );
};

export default Dashboard;