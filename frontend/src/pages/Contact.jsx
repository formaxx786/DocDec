import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <p className="text-5xl font-bold text-gray-900">
          CONTACT <span className="text-[#5f6FFF]">US</span>
        </p>
        <div className="w-24 h-1 bg-[#5f6FFF] mx-auto mt-4 rounded-full"></div>
      </div>
      
      <div className="flex flex-col lg:flex-row items-stretch gap-12 bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="lg:w-1/2 flex">
          <img 
            src={assets.contact_image} 
            alt="Contact DocDec" 
            className="w-full h-full object-cover rounded-xl shadow-lg"
          />
        </div>
        
        <div className="lg:w-1/2 flex flex-col justify-center space-y-8 p-4">
          <div className="border-l-4 border-[#5f6FFF] pl-6">
            <p className="text-2xl font-bold text-gray-900 mb-3">Our OFFICE</p>
            <p className="text-gray-700 text-lg">
              123 Medical Center Drive <br /> Health City, India
            </p>
          </div>
          
          <div className="border-l-4 border-[#5f6FFF] pl-6">
            <p className="text-gray-700 text-lg">
              Tel: +91-25738-35721 <br /> Email: support@docdec.com
            </p>
          </div>
          
          <div className="bg-gradient-to-r from-[#5f6FFF]/10 to-[#5f6FFF]/20 p-6 rounded-xl border border-[#5f6FFF]/30">
            <p className="text-xl font-bold text-[#5f6FFF] mb-3">Careers at DocDec</p>
            <p className="text-gray-700 mb-6">
              Learn more about our teams and job openings.
            </p>
            <button className="bg-[#5f6FFF] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#4a5de8] transition-all duration-300 transform hover:scale-105 shadow-md">
              Explore Jobs
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact