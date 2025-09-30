import React, { useContext, useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Doctors = () => {
  const {speciality} = useParams()
  const [filterDoc,setFilterDoc] = useState([])
  const navigate = useNavigate();
  const {doctors} = useContext(AppContext)
  

  const applyFilter = () => {
   if(speciality){
    setFilterDoc (doctors.filter(doc => doc.speciality === speciality));
   }
   else{
    setFilterDoc(doctors);
   }
  }

  useEffect(()=>{
    applyFilter();
  },[doctors,speciality])
  
  // Specialities array for cleaner code
  const specialities = [
    "General Physician",
    "Gynecologist",
    "Dermatologist",
    "Pediatricians",
    "Neurologist",
    "Gastroenterologist"
  ];

  const handleSpecialityClick = (spec) => {
    if (speciality === spec) {
      navigate('/doctors');
    } else {
      navigate(`/doctors/${encodeURIComponent(spec)}`);
    }
  }

  return (
    <div className='max-w-7xl mx-auto px-4 py-8'>
      {/* Header */}
      <div className='text-center mb-8'>
        <h1 className='text-3xl font-bold text-gray-900 mb-2'>
          {speciality ? `${speciality} Specialists` : 'Our Medical Team'}
        </h1>
        <p className='text-gray-600'>Browse through our team of experienced healthcare professionals.</p>
      </div>

      <div className='flex flex-col lg:flex-row gap-8'>
        {/* Specialities Filter Section */}
        <div className='lg:w-1/4'>
          <div className='bg-white p-6 rounded-lg shadow-md border border-gray-200'>
            <h2 className='font-semibold text-lg text-gray-800 mb-4 pb-2 border-b border-gray-200'>Filter by Speciality</h2>
            <div className='space-y-2'>
              {specialities.map((spec, index) => (
                <p 
                  key={index}
                  onClick={() => handleSpecialityClick(spec)}
                  className={`p-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-indigo-50 hover:text-indigo-700 ${
                    speciality === spec 
                    ? "bg-indigo-100 text-indigo-700 font-medium border border-indigo-200" 
                    : "text-gray-700 hover:border-indigo-100"
                  }`}
                >
                  {spec}
                </p>
              ))}
              <p 
                onClick={() => navigate('/doctors')}
                className={`p-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-gray-100 ${
                  !speciality 
                  ? "bg-gray-100 text-gray-900 font-medium border border-gray-200" 
                  : "text-gray-700"
                }`}
              >
                Show All Doctors
              </p>
            </div>
          </div>
        </div>

        {/* Doctors Grid */}
        <div className='lg:w-4/6'>
          {filterDoc.length === 0 ? (
            <div className='text-center py-12 bg-white rounded-lg shadow-md border border-gray-200'>
              <p className='text-gray-500 text-lg'>No doctors found{speciality ? ` for ${speciality}` : ''}.</p>
              <button 
                onClick={() => navigate('/doctors')}
                className='mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors'
              >
                View All Doctors
              </button>
            </div>
          ) : (
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
              {filterDoc.map((item,index) => (
                <div 
                  onClick={() => navigate(`/appointment/${item._id}`)} 
                  key={index} 
                  className='border border-blue-100 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-white group'
                >
                  <div className='h-48 bg-blue-50 overflow-hidden'>
                    <img 
                      className='bg-blue-200 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500' 
                      src={item.image} 
                      alt={`Doctor ${item.name}`} 
                    />
                  </div>
                  
                  <div className='p-4 flex flex-col gap-2'>
                    <div className='flex items-center gap-2'>
                <span className={`w-2 h-2 ${item.available ? 'bg-green-500' : 'bg-gray-500'} rounded-full animate-pulse`}></span>
                <p className={`text-sm font-medium ${item.available ? 'text-green-500' : 'text-gray-500'}`}>{item.available ? 'Available' : 'Not Available'}</p>
              </div>
                    
                    <h3 className='font-semibold text-lg text-blue-900 truncate'>{item.name}</h3>
                    <p className='text-sm text-gray-600'>{item.speciality}</p>
                    
                    {/* <div className='flex justify-between items-center mt-2 text-sm'>
                      <span className='text-gray-500'>{item.experience} years exp</span>
                      <span className='font-medium text-blue-700'>₹{item.fees}</span>
                    </div> */}
                  </div>
                  
                  {/* <div className='px-4 pb-4'>
                    <button className='w-full py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors duration-200'>
                      View Profile
                    </button>
                  </div> */}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Doctors