import React from 'react'
import { useContext } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { useEffect } from 'react'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'

const DoctorAppointments = () => {

  const {dToken,appointments,getAppointments,completeAppointment,cancelAppointment}=useContext(DoctorContext)
  const {calculateAge,slotDateFormat,currency} = useContext(AppContext)

  useEffect(()=>{
    if(dToken){
      getAppointments()
    }
  },[dToken])

  return (
    <div className="w-full p-4 sm:p-6">
      <p className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
        All Appointments
      </p>

      {/* Desktop View */}
      <div className="hidden md:block bg-white rounded-lg shadow-md overflow-x-auto">
        {/* Header */}
        <div className="grid grid-cols-7 gap-2 sm:gap-4 p-3 sm:p-4 border-b font-semibold text-gray-700 min-w-[800px]">
          <p className="text-xs sm:text-sm">#</p>
          <p className="text-xs sm:text-sm">Patient</p>
          <p className="text-xs sm:text-sm">Payment</p>
          <p className="text-xs sm:text-sm">Age</p>
          <p className="text-xs sm:text-sm">Date & Time</p>
          <p className="text-xs sm:text-sm">Fees</p>
          <p className="text-xs sm:text-sm">Action</p>
        </div>

        {/* Appointments List */}
        {appointments.reverse().map((item, index) => (
          <div 
            key={index} 
            className="grid grid-cols-7 gap-2 sm:gap-4 p-3 sm:p-4 border-b items-center hover:bg-gray-50 transition-colors min-w-[800px]"
          >
            {/* Index */}
            <p className="text-xs sm:text-sm text-gray-700">{index + 1}</p>
            
            {/* Patient Info */}
            <div className="flex items-center gap-2">
              <img 
                src={item.userData.image} 
                alt={item.userData.name}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover"
              />
              <p className="text-xs sm:text-sm font-medium text-gray-800">{item.userData.name}</p>
            </div>
            
            {/* Payment */}
            <div>
              <p className={`text-xs sm:text-sm font-medium inline-block px-2 py-1 rounded ${
                item.payment ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
              }`}>
                {item.payment ? 'Online' : 'Cash'}
              </p>
            </div>
            
            {/* Age */}
            <p className="text-xs sm:text-sm text-gray-700">{calculateAge(item.userData.dob)}</p>
            
            {/* Date & Time */}
            <p className="text-xs sm:text-sm text-gray-700">
              {slotDateFormat(item.slotDate)}, {item.slotTime}
            </p>
            
            {/* Fees */}
            <p className="text-xs sm:text-sm font-semibold text-gray-800">
              {currency}{item.amount}
            </p>
            
            {/* Actions */}
            <div className="flex items-center gap-2">
              {item.cancelled ? (
                <p className="text-xs sm:text-sm text-red-500 font-medium">Cancelled</p>
              ) : item.isCompleted ? (
                <p className="text-xs sm:text-sm text-green-500 font-medium">Completed</p>
              ) : (
                <>
                  <img 
                    onClick={()=>completeAppointment(item._id)}
                    src={assets.tick_icon} 
                    alt="Complete"
                    className="w-6 h-6 sm:w-8 sm:h-8 cursor-pointer hover:scale-110 transition-transform"
                  />
                  <img 
                    onClick={()=>cancelAppointment(item._id)} 
                    src={assets.cancel_icon} 
                    alt="Cancel"
                    className="w-6 h-6 sm:w-8 sm:h-8 cursor-pointer hover:scale-110 transition-transform"
                  />
                </>
              )}
            </div>
          </div>
        ))}

        {/* Empty State */}
        {appointments.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            <p className="text-sm sm:text-base">No appointments found</p>
          </div>
        )}
      </div>

      {/* Mobile View - Card Layout */}
      <div className="md:hidden space-y-4">
        {appointments.reverse().map((item, index) => (
          <div 
            key={index}
            className="bg-white rounded-lg shadow-md p-4 space-y-3"
          >
            {/* Patient Info Header */}
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-3">
                <img 
                  src={item.userData.image} 
                  alt={item.userData.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-gray-800">{item.userData.name}</p>
                  <p className="text-xs text-gray-500">#{index + 1}</p>
                </div>
              </div>
              <p className={`text-xs font-medium px-3 py-1 rounded ${
                item.payment ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
              }`}>
                {item.payment ? 'Online' : 'Cash'}
              </p>
            </div>

            {/* Appointment Details */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Age:</span>
                <span className="text-sm font-medium text-gray-800">{calculateAge(item.userData.dob)}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Date & Time:</span>
                <span className="text-sm font-medium text-gray-800">
                  {slotDateFormat(item.slotDate)}, {item.slotTime}
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Fees:</span>
                <span className="text-sm font-semibold text-gray-800">
                  {currency}{item.amount}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-3 border-t">
              {item.cancelled ? (
                <p className="text-center text-sm text-red-500 font-medium py-2">Cancelled</p>
              ) : item.isCompleted ? (
                <p className="text-center text-sm text-green-500 font-medium py-2">Completed</p>
              ) : (
                <div className="flex gap-3">
                  <button
                    onClick={()=>completeAppointment(item._id)}
                    className="flex-1 flex items-center justify-center gap-2 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-colors"
                  >
                    <img src={assets.tick_icon} alt="Complete" className="w-5 h-5" />
                    <span className="text-sm font-medium">Complete</span>
                  </button>
                  <button
                    onClick={()=>cancelAppointment(item._id)}
                    className="flex-1 flex items-center justify-center gap-2 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition-colors"
                  >
                    <img src={assets.cancel_icon} alt="Cancel" className="w-5 h-5" />
                    <span className="text-sm font-medium">Cancel</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Empty State */}
        {appointments.length === 0 && (
          <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-500">
            <p className="text-sm">No appointments found</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default DoctorAppointments