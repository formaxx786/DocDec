import React from "react";
import { useContext } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { assets } from "../../assets/assets";
import { useEffect } from "react";
import { AppContext } from "../../context/AppContext";

const DoctorDashboard = () => {
  const { dashData, setDashData, getDashData, dToken,completeAppointment,cancelAppointment } =
    useContext(DoctorContext);
    const {currency,slotDateFormat} = useContext(AppContext);
  useEffect(() => {
    if (dToken) {
      getDashData();
    }
  }, [dToken]);

  return (
    dashData && (
      <div className="m-4 sm:m-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 flex items-center gap-4 hover:shadow-lg transition-shadow">
            <img
              src={assets.earning_icon}
              alt=""
              className="w-12 h-12 sm:w-16 sm:h-16"
            />
            <div>
              <p className="text-xl sm:text-xl font-semibold text-gray-500">
                {dashData.earnings}{currency}
              </p>
              <p className="text-sm sm:text-base text-gray-600">Earnings</p>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 flex items-center gap-4 hover:shadow-lg transition-shadow">
            <img
              src={assets.appointment_icon}
              alt=""
              className="w-12 h-12 sm:w-16 sm:h-16"
            />
            <div>
              <p className="text-xl sm:text-xl font-semibold text-gray-700">
                {dashData.appointments}
              </p>
              <p className="text-sm sm:text-base text-gray-500">Appointments</p>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 flex items-center gap-4 hover:shadow-lg transition-shadow">
            <img
              src={assets.patients_icon}
              alt=""
              className="w-12 h-12 sm:w-16 sm:h-16"
            />
            <div>
              <p className="text-xl sm:text-xl font-semibold text-gray-700">
                {dashData.patients}
              </p>
              <p className="text-sm sm:text-base text-gray-500">Patients</p>
            </div>
          </div>
        </div>
         <div className="bg-white col-span-1 sm:col-span-2 lg:col-span-3">


                    <div className="flex items-center gap-2.5 px-4 py-4 mt-6 sm:mt-8 lg:mt-10 rounded-t-lg border border-gray-200 bg-gray-50">
                      <img
                        src={assets.list_icon}
                        alt=""
                        className="w-5 h-5 sm:w-6 sm:h-6"
                      />
                      <p className="font-semibold text-base sm:text-lg text-gray-800">
                        Latest Bookings
                      </p>
                    </div>
                    <div className="pt-4 border-t-0">
                      {dashData.latestAppointment.map((item, index) => (
                        <div className="flex items-center px-6 py-3 gap-3 hover:bg-gray-100" key={index}>
                          <img className="rounded-full w-10" src={item.userData.image} alt="" />
                          <div className="flex-1">
                            <p className="text-gray-800 font-medium">{item.userData.name}</p>
                            <p className="text-gray-600">{slotDateFormat(item.slotDate)}</p>
                          </div>
                       <div>
  {item.cancelled ? (
    <p className="text-xs text-red-400 font-medium">Cancelled</p>
  ) : item.isCompleted ? (
    <p className="text-xs text-green-500 font-medium">Completed</p>
  ) : (
    <div className="flex gap-2">
      <button
        onClick={()=>completeAppointment(item._id)}
        className="flex items-center justify-center gap-1 bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 transition-colors"
      >
        <img src={assets.tick_icon} alt="Complete" className="w-4 h-4" />
        <span className="text-xs font-medium">Complete</span>
      </button>
      <button
        onClick={()=>cancelAppointment(item._id)}
        className="flex items-center justify-center gap-1 bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition-colors"
      >
        <img src={assets.cancel_icon} alt="Cancel" className="w-4 h-4" />
        <span className="text-xs font-medium">Cancel</span>
      </button>
    </div>
  )}
</div>
                        </div>
                      ))}
                    </div>
                  </div>
                
        
      </div>




    )
  );
};

export default DoctorDashboard;
