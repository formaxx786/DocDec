import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { AdminContext } from '../context/AdminContext'
import {useNavigate} from 'react-router-dom'
import { DoctorContext } from '../context/DoctorContext'

const Navbar = () => {
    const {aToken,setAToken} = useContext(AdminContext)
    const {dToken,setDToken} = useContext(DoctorContext)
    const navigate = useNavigate()
const Logout =()=>{
  navigate('/')
  aToken && setAToken('')
  aToken && localStorage.removeItem('aToken')
  dToken && setDToken('')
  dToken && localStorage.removeItem('dToken')
}

  return (
    <div className="bg-white shadow-xl border-b border-gray-100 px-6 py-0">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src={assets.admin_logo} alt="Logo" className="w-32 md:w-32 cursor-pointer transition-transform hover:scale-105 duration-200" />
          <p className="border px-2.5 py-0.5 rounded-full border-gray-400 text-gray-600">
            {aToken ? 'Admin' : 'Doctor'}
          </p>
        </div>
        <button onClick={Logout} className="bg-[#5f6FFF] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#4a5de8] transition-colors">
          Logout
        </button>
      </div>
    </div>
  )
}

export default Navbar