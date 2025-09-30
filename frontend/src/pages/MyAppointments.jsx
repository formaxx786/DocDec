import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from'react-router-dom'



const MyAppointments = () => {
  const {backendUrl,token,getDoctorsData}= useContext(AppContext)
  const[appointments,setAppointments]=useState([])
  const months = ["","Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

  const navigate = useNavigate()

  const slotDateFormat =(slotDate) => {
const dateArray = slotDate.split("/")
return dateArray[0] + " " + months[Number(dateArray[1])] + " " + dateArray[2]
  }

  const getUserAppointments = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/user/appointments", {
        headers:  {token} ,
      })

if (data.success) {
  setAppointments(data.appointments.reverse())
  console.log(data.appointments);
  
  
}


      
    } catch (error) {
      console.log(error);
      toast.error(error.message)
    }
  }

const cancelAppointment = async (appointmentId) => {
  try {
   const {data} = await axios.post(backendUrl + "/api/user/cancel-appointment", {appointmentId},{headers:  {token} })

   if(data.success){
    toast.success(data.message)
    getUserAppointments()
    getDoctorsData()
   }else{
    toast.error(data.message)
   }
  
    
    
  } catch (error) {
    console.log(error);
    
    toast.error(error.message)

  }
}

const initPay = (order) => {
  
const options = {
  key: import.meta.env.VITE_RAZORPAY_KEY_ID,
  amount: order.amount,
  currency: order.currency,
  name: "Appointment Payment",
  description: "Payment for appointment",
 
    order_id: order.id,
    receipt: order.receipt,
    handler:async (response) => {
      console.log(response);
      try {
        
        const {data} = await axios.post(backendUrl + "/api/user/verify-razorpay", response, {headers:  {token} })
        if(data.success){
          getUserAppointments()
          navigate("/my-appointments")
        }

      } catch (error) {
        
          console.log(error);
        toast.error(error.message)
      

      }
      
    }
 
}

const rzp = new window.Razorpay(options)

rzp.open()

}

const appointmentRazorpay = async (appointmentId) => {
  try {

    const {data} = await axios.post(backendUrl + "/api/user/payment-razorpay", {appointmentId},{headers:  {token} })

    if(data.success){
     initPay(data.order)
    }
    
  } catch (error) {
    
  }
}


  useEffect(()=>{
    if (token) {
      getUserAppointments()
    }
  },[token])

  return (
    <div className="max-w-6xl mx-auto p-6 min-h-screen py-8">
      <p className="text-4xl font-bold text-gray-900 mb-12 text-center">
        My <span className="text-[#5f6FFF]">Appointments</span>
      </p>
      <div className="space-y-6">
        {appointments.map((item,index)=>(
          <div key={index} className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="md:w-1/4 flex justify-center">
                <img src={item.docData.image} alt="" className="w-52 min-h-36 rounded-2xl object-cover  bg-[#5f6FFF]" />
              </div>
              <div className="md:w-2/4 space-y-4">
                <p className="text-2xl font-bold text-gray-900">{item.docData.name}</p>
                <p className="text-[#5f6FFF] font-semibold">{item.docData.speciality} </p>
                <p className="text-sm font-medium text-gray-600">Address: </p>
                <p className="text-gray-900">
                  {item.docData.address.line1}
                </p>
                <p className="text-gray-900">
                  {item.docData.address.line2}
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-600">
                    Date & Time: 
                  </span> 
                  <span className="text-gray-900 font-semibold">
                    {slotDateFormat(item.slotDate)} | {item.slotTime}
                  </span>
                </p>
              </div>
              <div className="md:w-1/4 flex flex-col gap-4 justify-center">
              {
                !item.cancelled && item.payment && !item.isCompleted && <button className='bg-indigo-50 text-stone-500 py-3 px-6 rounded-xl font-semibold'>
                  Paid
                </button>
              }
               
                {
                  !item.cancelled && !item.payment && !item.isCompleted &&    <button onClick={()=>appointmentRazorpay(item._id)} className="bg-[#5f6FFF] text-white py-3 px-6 rounded-xl font-semibold hover:bg-[#4a5de8] transition-colors">
                  Pay Online
                </button>
                }
               
                {
                  !item.cancelled && !item.isCompleted &&   <button onClick={()=>cancelAppointment(item._id)}  className="border-2 border-red-500 text-red-500 py-3 px-6 rounded-xl font-semibold hover:bg-red-500 hover:text-white transition-colors">
                  Cancel Appointment
                </button>
                }
                {
                  item.cancelled && !item.isCompleted &&  <button className='border-2 border-red-500 text-red-500 py-3 px-6 rounded-xl font-semibold '>Appoinment cancelled</button>
                }
                {
                  item.isCompleted && <button className='border-2 border-green-500 text-green-500 py-3 px-6 rounded-xl font-semibold '>Appoinment completed</button> 
                }
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyAppointments