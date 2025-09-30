import React from 'react'
import { assets } from '../assets/assets'

const Header = () => {
  return (
    <div className='flex flex-col md:flex-row justify-between items-center bg-gradient-to-r px-6 md:px-16 py-8 md:py-12 rounded-2xl mb-12 shadow-lg min-h-[350px] md:min-h-[400px]' style={{backgroundColor: '#5f6FFF'}}>
      {/*-------left  side --------- */}
      <div className='flex flex-col gap-6 text-center md:text-left w-full md:w-1/2 z-10 order-2 md:order-1'>
        <h1 className='text-3xl md:text-4xl lg:text-5xl text-white font-bold leading-tight md:leading-tight lg:leading-tight'>
          Book Appointment <br /> with Trusted Doctors
        </h1>
        
        <div className='flex flex-col sm:flex-row items-center gap-4 text-white text-sm md:text-base'>
          <img className='w-28 md:w-32' src={assets.group_profiles} alt="Trusted patients" />
          <p className='opacity-90 max-w-md'>
            Simply browse through our extensive list of trusted doctors, schedule your appointment with just a few clicks, and get the care you deserve.
          </p>
        </div>
        
        <div className='flex justify-center md:justify-start'>
          <a 
            href="#speciality" 
            className='inline-flex items-center gap-3 bg-white px-6 py-3 md:px-8 md:py-3 rounded-full text-blue-600 font-medium text-sm md:text-base transition-all duration-300 hover:scale-105 hover:shadow-lg'
          >
            Book appointment 
            <svg className='w-4 h-4' fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd"></path>
            </svg>
          </a>
        </div>
      </div>
      
      {/*-------right side --------- */}
      <div className='w-full md:w-2/5 lg:w-2/5 flex justify-center md:justify-end items-center order-1 md:order-2 mb-6 md:mb-0'>
        <img 
          src={assets.header_img} 
          alt="Doctor with patient" 
          className='w-full max-w-xs md:max-w-full h-auto rounded-lg shadow-xl'
        />
      </div>
    </div>
  )
}

export default Header