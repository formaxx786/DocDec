import React, { useContext, useEffect } from "react";
import { AdminContext } from "../../context/AdminContext";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets";

const AllAppointments = () => {
  const { aToken, appointments, getAllAppointments, cancelAppointment } =
    useContext(AdminContext);
  const { calculateAge, slotDateFormat, currency } = useContext(AppContext);

  useEffect(() => {
    if (aToken) {
      getAllAppointments();
    }
  }, [aToken]);

  return (
    <div className="w-full p-4 sm:p-6">
      <p className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
        All Appointments
      </p>
      <div className="bg-white rounded-xs shadow-md overflow-x-auto">
        <div className="grid grid-cols-7 gap-2 sm:gap-4 p-3 sm:p-4 border-b font-semibold text-gray-700 min-w-[800px]">
          <p className="text-xs sm:text-sm">#</p>
          <p className="text-xs sm:text-sm">Patient</p>
          <p className="text-xs sm:text-sm">Age</p>
          <p className="text-xs sm:text-sm">Date & Time</p>
          <p className="text-xs sm:text-sm">Doctor</p>
          <p className="text-xs sm:text-sm">Fees</p>
          <p className="text-xs sm:text-sm">Action</p>
        </div>

        {appointments.map((item, index) => (
          <div
            key={index}
            className="grid grid-cols-7 gap-2 sm:gap-4 p-3 sm:p-4 border-b items-center hover:bg-gray-50 min-w-[800px]"
          >
            <p className="text-gray-600 text-xs sm:text-sm">{index + 1}</p>
            <div className="flex items-center gap-1 sm:gap-2">
              <img
                src={item.userData.image}
                alt=""
                className="w-6 h-6 sm:w-8 sm:h-8 rounded-full object-cover"
              />
              <p className="text-gray-700 text-xs sm:text-sm truncate">
                {item.userData.name}
              </p>
            </div>
            <p className="text-xs sm:text-sm">
              {calculateAge(item.userData.dob)}
            </p>
            <p className="text-xs sm:text-sm">
              {slotDateFormat(item.slotDate)}, {item.slotTime}
            </p>
            <div className="flex items-center gap-1 sm:gap-2">
              <img
                src={item.docData.image}
                alt=""
                className="bg-gray-300 w-6 h-6 sm:w-8 sm:h-8 rounded-full object-cover"
              />
              <p className="text-gray-700 text-xs sm:text-sm truncate">
                {item.docData.name}
              </p>
            </div>
            <p>
              {item.amount}
              {currency}
            </p>
            {item.cancelled ? (
              <p className="text-xs text-red-400 font-medium ">Cancelled</p>
            ) : item.isCompleted ? (
              <p className="text-xs text-green-500 font-medium ">Completed</p>
            ) : (
              <img
                onClick={() => cancelAppointment(item._id)}
                className="w-10 cursor-pointer"
                src={assets.cancel_icon}
                alt=""
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllAppointments;
