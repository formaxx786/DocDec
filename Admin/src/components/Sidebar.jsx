import React, { useContext } from "react";
import { AdminContext } from "../context/AdminContext";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";
import { DoctorContext } from "../context/DoctorContext";

const Sidebar = () => {
  const { aToken } = useContext(AdminContext);
  const { dToken } = useContext(DoctorContext);
  
  return (
    <div className="min-w-16 md:min-w-64 w-16 md:w-64 bg-white shadow-2xl h-screen p-2 md:p-6 transition-all duration-300 flex-shrink-0">
      {aToken && (
        <ul className="space-y-2 md:space-y-4">
          <NavLink 
            to={"/admin-dashboard"} 
            className={({isActive}) => `flex items-center justify-center md:justify-start gap-2 md:gap-4 p-2 md:p-4 rounded-lg md:rounded-xl transition-colors ${isActive ? 'bg-[#5f6FFF] text-white' : 'text-gray-700 hover:bg-gray-100'}`}
          >
            <img src={assets.home_icon} alt="Dashboard" className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" />
            <p className="font-medium hidden md:block">Dashboard</p>
          </NavLink>
          <NavLink 
            to={"/all-appointments"} 
            className={({isActive}) => `flex items-center justify-center md:justify-start gap-2 md:gap-4 p-2 md:p-4 rounded-lg md:rounded-xl transition-colors ${isActive ? 'bg-[#5f6FFF] text-white' : 'text-gray-700 hover:bg-gray-100'}`}
          >
            <img src={assets.appointment_icon} alt="Appointments" className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" />
            <p className="font-medium hidden md:block">Appointments</p>
          </NavLink>
          <NavLink 
            to={'/add-doctor'} 
            className={({isActive}) => `flex items-center justify-center md:justify-start gap-2 md:gap-4 p-2 md:p-4 rounded-lg md:rounded-xl transition-colors ${isActive ? 'bg-[#5f6FFF] text-white' : 'text-gray-700 hover:bg-gray-100'}`}
          >
            <img src={assets.add_icon} alt="Add Doctor" className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" />
            <p className="font-medium hidden md:block">Add Doctor</p>
          </NavLink>
          <NavLink 
            to={'/doctor-list'} 
            className={({isActive}) => `flex items-center justify-center md:justify-start gap-2 md:gap-4 p-2 md:p-4 rounded-lg md:rounded-xl transition-colors ${isActive ? 'bg-[#5f6FFF] text-white' : 'text-gray-700 hover:bg-gray-100'}`}
          >
            <img src={assets.people_icon} alt="Doctors List" className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" />
            <p className="font-medium hidden md:block">Doctors List</p>
          </NavLink>
        </ul>
      )}

      {dToken && (
        <ul className="space-y-2 md:space-y-4">
          <NavLink 
            to={"/doctor-dashboard"} 
            className={({isActive}) => `flex items-center justify-center md:justify-start gap-2 md:gap-4 p-2 md:p-4 rounded-lg md:rounded-xl transition-colors ${isActive ? 'bg-[#5f6FFF] text-white' : 'text-gray-700 hover:bg-gray-100'}`}
          >
            <img src={assets.home_icon} alt="Dashboard" className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" />
            <p className="font-medium hidden md:block">Dashboard</p>
          </NavLink>
          <NavLink 
            to={"/doctor-appointments"} 
            className={({isActive}) => `flex items-center justify-center md:justify-start gap-2 md:gap-4 p-2 md:p-4 rounded-lg md:rounded-xl transition-colors ${isActive ? 'bg-[#5f6FFF] text-white' : 'text-gray-700 hover:bg-gray-100'}`}
          >
            <img src={assets.appointment_icon} alt="Appointments" className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" />
            <p className="font-medium hidden md:block">Appointments</p>
          </NavLink>
        
          <NavLink 
            to={'/doctor-profile'} 
            className={({isActive}) => `flex items-center justify-center md:justify-start gap-2 md:gap-4 p-2 md:p-4 rounded-lg md:rounded-xl transition-colors ${isActive ? 'bg-[#5f6FFF] text-white' : 'text-gray-700 hover:bg-gray-100'}`}
          >
            <img src={assets.people_icon} alt="Doctors List" className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" />
            <p className="font-medium hidden md:block">Profile</p>
          </NavLink>
        </ul>
      )}
    </div>
  );
};

export default Sidebar;