import React from 'react'
import { specialityData } from '../assets/assets'
import { Link } from 'react-router-dom'

const SpecialityMenu = () => {
  return (
    <div id='speciality' className='flex flex-col justify-center items-center text-center gap-6 my-16 px-5 md:px-20 max-w-7xl mx-auto'>
        <h1 className='text-3xl md:text-4xl font-bold text-gray-900'>Find by Speciality</h1>
        <p className='text-gray-600 md:text-lg max-w-2xl'>Browse through our extensive list of trusted medical specialists and schedule your appointment hassle-free.</p>
        
        <div className='flex justify-start sm:justify-center gap-4 md:gap-6 lg:gap-8 overflow-x-auto pt-5 pb-6 w-full hide-scrollbar'>
            {specialityData.map((item, index) => (
                <Link 
                  onClick={() => window.scrollTo(0, 0)} 
                  className='flex flex-col items-center text-center cursor-pointer flex-shrink-0 transition-all duration-300 hover:-translate-y-2 group w-20 sm:w-28'  
                  key={index} 
                  to={`/doctors/${item.speciality}`} 
                >
                 <div className='bg-blue-50 p-4 rounded-2xl mb-3 group-hover:bg-blue-100 group-hover:shadow-md transition-colors duration-300'>
                   <img className='w-10 h-10 sm:w-14 sm:h-14 object-contain' src={item.image} alt={item.speciality} />
                 </div>
                 <p className='text-xs sm:text-sm font-medium text-gray-700 group-hover:text-blue-600 transition-colors'>{item.speciality}</p>
                </Link>
            ))}
        </div>
    </div>
  )
}

export default SpecialityMenu