import React from 'react';
import { Users, Calendar, Activity, DollarSign, MoreHorizontal } from 'lucide-react';
import Dashboard from '../Pages/Dashboard/Dashboard';


const StatCard = ({ title, value, icon, color, trend }) => (
  <div className="bg-white  p-5 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between transition duration-300 hover:shadow-md">
    <div>
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="text-3xl font-bold text-gray-800 mt-1">{value}</p>
      <p className="text-xs text-gray-400 mt-2">{trend}</p>
    </div>
    <div className={`p-3 rounded-full ${color}`}>
      {React.cloneElement(icon, { size: 24 })}
    </div>
  </div>
);


const StatusBadge = ({ status }) => {
  let colorClass = '';
  switch (status) {
    case 'Confirmed':
      colorClass = 'bg-green-100 text-green-700';
      break;
    case 'Pending':
      colorClass = 'bg-yellow-100 text-yellow-700';
      break;
    case 'Cancelled':
      colorClass = 'bg-red-100 text-red-700';
      break;
    case 'Complete':
      colorClass = 'bg-blue-100 text-blue-700';
      break;
    default:
      colorClass = 'bg-gray-100 text-gray-700';
  }

  return (
    <span className={`inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full ${colorClass}`}>
      {status}
    </span>
  );
};


const DoctorItem = ({ name, dept, status }) => {
  const statusColor = status === "Available" ? "text-green-500" : status === "In Surgery" ? "text-red-500" : "text-yellow-500";
  const statusDot = status === "Available" ? "bg-green-500" : status === "In Surgery" ? "bg-red-500" : "bg-yellow-500";

  return (
    <div className="flex items-center justify-between border-b pb-2 last:border-b-0 last:pb-0">
      <div className="flex items-center space-x-3">
        
        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-sm font-medium text-gray-600">
          {name.charAt(4)}
        </div>
        <div>
          <p className="font-semibold text-gray-700">{name}</p>
          <p className="text-xs text-gray-500">{dept}</p>
        </div>
      </div>
      <div className="flex items-center space-x-1">
        <span className={`w-2 h-2 rounded-full ${statusDot}`}></span>
        <span className={`text-xs font-medium ${statusColor}`}>{status}</span>
      </div>
    </div>
  );
};



const DashboardHome = () => {
  const recentAppointments = [
    { id: 1, patient: "Alice Johnson", doctor: "Dr. Smith", time: "10:00 AM", dept: "Cardiology", status: "Confirmed" },
    { id: 2, patient: "Robert Davis", doctor: "Dr. Doe", time: "11:30 AM", dept: "Neurology", status: "Pending" },
    { id: 3, patient: "Linda Garcia", doctor: "Dr. White", time: "01:00 PM", dept: "Pediatrics", status: "Cancelled" },
    { id: 4, patient: "David Rodriguez", doctor: "Dr. Brown", time: "02:30 PM", dept: "Dental", status: "Complete" },
    { id: 5, patient: "Maria Lee", doctor: "Dr. Smith", time: "04:00 PM", dept: "Cardiology", status: "Confirmed" },
  ];

  return (
    <Dashboard>
    <div className="p-6 bg-gray-50 min-h-screen w-full">
      
      <h1 className="text-xl font-bold text-blue-600 mb-6">Dashboard Overview</h1>

      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard 
          title="Total Patients" 
          value="1,245" 
          icon={<Users className="text-blue-600" />} 
          color="bg-blue-100"
          trend="+12% from last week"
        />
        <StatCard 
          title="Appointments Today" 
          value="84" 
          icon={<Calendar className="text-purple-600" />} 
          color="bg-purple-100"
          trend="5 pending"
        />
        <StatCard 
          title="Operations" 
          value="12" 
          icon={<Activity className="text-red-600" />} 
          color="bg-red-100"
          trend="2 Active now"
        />
        <StatCard 
          title="Hospital Earnings" 
          value="$34,000" 
          icon={<DollarSign className="text-green-600" />} 
          color="bg-green-100"
          trend="+5% daily avg"
        />
      </div>
      <hr className="my-6 border-gray-200" />

      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        
        
        <div className="lg:col-span-2 bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-700">Hospital Survey (Patient Flow)</h3>
            <select className="text-sm border rounded p-1 text-gray-500">
              <option>This Week</option>
              <option>This Month</option>
            </select>
          </div>
          
          <div className="h-50 flex items-end justify-between gap-2 px-2">
            {[40, 60, 30, 80, 55, 90, 45].map((h, i) => (
              <div key={i} className="w-full bg-blue-500 rounded-t-md opacity-80 hover:opacity-100 transition-all" style={{ height: `${h}%` }}></div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-400 mt-2">
            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
          </div>
        </div>

        
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-700 mb-4">Available Doctors</h3>
          <div className="space-y-4">
            <DoctorItem name="Dr. Sarah Smith" dept="Cardiology" status="Available" />
            <DoctorItem name="Dr. John Doe" dept="Neurology" status="In Surgery" />
            <DoctorItem name="Dr. Emily White" dept="Pediatrics" status="Available" />
            <DoctorItem name="Dr. Mike Brown" dept="Dental" status="On Break" />
          </div>
          <button className="w-full mt-4 py-2 text-sm text-blue-600 font-semibold hover:bg-blue-50 rounded">View All Doctors</button>
        </div>
      </div>

      <hr className="my-6 border-gray-200" />

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex justify-between items-center">
          <h3 className="font-bold text-gray-700">Recent Appointments</h3>
          <button className="text-sm text-blue-500 hover:text-blue-700">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50 text-gray-700 uppercase font-semibold text-xs">
              <tr>
                <th className="px-6 py-3">Patient Name</th>
                <th className="px-6 py-3">Doctor</th>
                <th className="px-6 py-3">Department</th>
                <th className="px-6 py-3">Time</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentAppointments.map((appointment) => (
                <tr key={appointment.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{appointment.patient}</td>
                  <td className="px-6 py-4">{appointment.doctor}</td>
                  <td className="px-6 py-4">{appointment.dept}</td>
                  <td className="px-6 py-4">{appointment.time}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={appointment.status} />
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-gray-400 hover:text-gray-600">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    </Dashboard>
  );
};

export default DashboardHome;