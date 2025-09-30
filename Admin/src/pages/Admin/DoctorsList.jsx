import React from 'react'
import { useContext } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { useEffect } from 'react'

const DoctorsList = () => {

  const {doctors,aToken,getAllDoctors,changeAvailability} = useContext(AdminContext)

  useEffect(()=>{
if(aToken){
  getAllDoctors()
}
  },[aToken])

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">All Doctors</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {
          doctors.map((item,index)=>(
            <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 border border-gray-100 overflow-hidden group">
              <div className="relative overflow-hidden">
                <img 
                  src={item.image} 
                  alt="" 
                  className="w-full h-48 object-cover group-hover:bg-[#5f6FFF] transition-colors duration-300" 
                />
              </div>
              <div className="p-5">
                <p className="text-lg font-semibold text-gray-800 mb-1 group-hover:text-[#5f6FFF] transition-colors duration-300">{item.name}</p>
                <p className="text-gray-600 mb-3 text-sm">{item.speciality}</p>
                <div className="flex items-center space-x-2">
                  <input 
                  onChange={()=>{
                    changeAvailability(item._id)
                  }}
                    type="checkbox" 
                    checked={item.available} 
                    className="w-4 h-4 text-[#5f6FFF] bg-gray-100 border-gray-300 rounded focus:ring-2 focus:ring-[#5f6FFF] accent-[#5f6FFF]"
                  />
                  <p className={`text-sm font-medium ${item.available ? 'text-[#5f6FFF]' : 'text-gray-500'}`}>
                    Available
                  </p>
                </div>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default DoctorsList