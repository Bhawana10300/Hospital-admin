import React from "react";
import Login from "./Pages/Auth/Login";
import Register from "./Pages/Auth/Register";
import ForgotPassword from "./Pages/Auth/ForgetPassword";
import ProtectedRoutes from "./Components/Protected/ProtectedRoutes";
import { useRoutes } from "react-router-dom";
import Dashboard from "./Pages/Dashboard/Dashboard";
import Appointments from "./Components/Sidebar/Appointment";
import Prescriptions from "./Components/Sidebar/Prescriptions";
import History from "./Components/Sidebar/History";
import Vitalsigns from "./Components/Sidebar/Hospital";
import Report from "./Components/Sidebar/Report";
import Message from "./Components/Sidebar/Patient";
import DashboardHome from "./Layout/Dashbordhome";
import Doctor from "./Components/Sidebar/Doctor";   
import Hospital from "./Components/Sidebar/Hospital";


const appRoutes = [
  //public routes
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
  },

  //protected route
  {
    path: "/dashboard",
    element: <ProtectedRoutes />,
    children: [
      {
        index: true,
        element: <DashboardHome />,
      },
      {
        path: "appointments",
        element: <Appointments />,
      },
      {
        path: "prescriptions",
        element: <Prescriptions />,
      },
      {
        path: "history",
        element: <History />,
      },
      {
        path: "hospital",
        element: <Hospital />,
      },
      {
        path: "patient",
        element: <Message />,
      },
      {
        path: "report",
        element: <Report />,
      },
       {
        path: "doctors",
         element: <Doctor />,
       },
       
    ],
  },
];

const App = () => {
  const routes = useRoutes(appRoutes);
  return <div>{routes}</div>;
};

export default App;
