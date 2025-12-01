import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { IoHomeOutline } from "react-icons/io5";
import { GiHospitalCross } from "react-icons/gi";
import {
  MdFolderCopy,
  MdMessage,
  MdOutlineLanguage,
  MdReport,
} from "react-icons/md";

import { FaRegCalendar, FaUserCheck, FaUserDoctor } from "react-icons/fa6";
import { LuHistory } from "react-icons/lu";

import { RiHospitalFill } from "react-icons/ri";
import { BiSolidLogOutCircle } from "react-icons/bi";
import { useCallback } from "react";
import { useAuth } from "../Context/Authcontext";
import { IoIosLogOut } from "react-icons/io";
const Sidebar = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const out = useCallback(async () => {
    try {
      await logout();
      navigate("/", { replace: true });
    } catch (err) {
      console.log(err.message);
    }
  }, [logout, navigate]);
  const menuItems = [
    {
      label: "Dashboard",
      icon: <IoHomeOutline />,
      link: "/dashboard",
    },
    {
      label: "Appointments",
      icon: <FaRegCalendar />,
      link: "/dashboard/appointments",
    },
    {
      label: "Prescriptions",
      icon: <MdFolderCopy />,
      link: "/dashboard/prescriptions",
    },
    {
      label: "Doctor",
      icon: <FaUserDoctor />,
      link: "/dashboard/doctors",
    },
    {
      label: "History",
      icon: <LuHistory />,
      link: "/dashboard/history",
    },
    {
      label: "Hospital",
      icon: <RiHospitalFill />,
      link: "/dashboard/hospital",
    },
    {
      label: "Patient",
      icon:<FaUserCheck />,

      link: "/dashboard/patient",
    },
    { label: "Report", icon: <MdReport />, link: "/dashboard/report" },
    //  { label: "Logout", icon: <BiSolidLogOutCircle />, link: "/dashboard/logout" },
  ];
  return (
    <>
      <div className="bg-blue-500  flex flex-col w-50 z-0  h-screen  shadow-white m-0">
        <h2 className=" text-7xl ml-10 text-white   text-center font-bold">
          <GiHospitalCross />
        </h2>
        {menuItems.map((item) => (
          <Link
            key={item.label}
            to={item.link}
            className="flex items-center text-white gap-4 p-4 rounded hover:bg-blue-300 hover:text-white "
          >
            {item.icon}
            {item.label}
          </Link>
        ))}
        <button
          onClick={out}
          className="flex gap-3 p-3 rounded items-center hover:bg-blue-600 hover:text-white text-white font-medium transition"
        >
          <IoIosLogOut className="text-xl" />
          Logout
        </button>
      </div>
    </>
  );
};

export default Sidebar;
