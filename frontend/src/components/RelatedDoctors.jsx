import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'

const RelatedDoctors = ({speciality,docId}) => {
    const {doctors} = useContext(AppContext)
const navigate= useNavigate()
    const [relDoc,setRelDocs] = useState([])


    useEffect(()=>{
        if(doctors.length>0 && speciality){

            const doctorsData = doctors.filter(doc=>doc.speciality===speciality && doc._id!==docId)
            setRelDocs(doctorsData)

}

    },[doctors,speciality,docId])

  return (
    <div>
      <div className='flex flex-col items-center gap-8 my-16 text-gray-900 px-4 md:px-8 max-w-7xl mx-auto'>
      <div className='text-center max-w-2xl'>
        <h1 className='text-3xl md:text-4xl font-bold mb-4 text-blue-900'>Related Doctors</h1>
        <p className='text-gray-600 md:text-lg'>Simply browse through our extensive list of trusted doctors and healthcare professionals.</p>
      </div>
      
      <div className='w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6'>
        {relDoc.slice(0,5).map((item,index) => (
          <div onClick={()=>{navigate(`/appointment/${item._id}`);scrollTo(0,0)}} key={index} className='border border-blue-100 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 bg-white group'>
            <div className='h-40 bg-blue-50 overflow-hidden'>
              <img 
                className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500' 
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
              
            </div>
            
            <div className='px-4 pb-4'>
              <button className='w-full py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors duration-200'>
                View Profile
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <button onClick={()=>{navigate('/doctors');scrollTo(0,0)}} className='px-8 py-3 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition-colors duration-200 shadow-md hover:shadow-lg'>
        View All Doctors
      </button>
    </div>
    </div>
  )
}

export default RelatedDoctors
