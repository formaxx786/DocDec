import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Banner = () => {
  const navigate = useNavigate()
  return (
    <div className='flex flex-col md:flex-row justify-between items-center  px-5 my-20 md:mx-10 md:px-10 py-0 rounded-2xl shadow-md' style={{backgroundColor: '#5f6FFF'}}>
      {/*------------left side----------*/}
      <div className='flex flex-col gap-3 text-center md:text-left mb-4 md:mb-0 md:w-1/2'>
        <div className='space-y-1'>
          <p className='text-blue-100 text-xl font-semibold  md:text-md'>Book Appointment</p>
          <p className='text-2xl md:text-3xl font-bold text-white'>with 100+ Trusted Doctors</p>
        </div>
        <p className='text-blue-100 text-xs md:text-sm max-w-md'>
          Experience hassle-free booking with certified healthcare professionals.
        </p>
        <button onClick={()=>{navigate('/login');scrollTo(0,0)}} className='bg-white text-blue-600 px-5 py-2 rounded-full font-medium text-xs md:text-sm hover:bg-blue-50 transition-colors duration-300 shadow-md hover:shadow-lg w-fit mx-auto md:mx-0 mt-2'>
          Create Account
        </button>
      </div>

      {/*------------right side----------*/}
      <div className='hidden md:block md:w-1/2 lg:w-[370px] relative'>
        <img 
          src={assets.appointment_img} 
          alt="Doctor appointment illustration" 
          className='w-40 md:w-56 h-auto rounded-lg'
        />
      </div>
    </div>
  )
}

export default Banner