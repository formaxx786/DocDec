import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const Login = () => {

  const{backendUrl,token,setToken} = useContext(AppContext)

  const navigate = useNavigate()

  const [state, setState] = useState('Sign up')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')

  const onSubmitHandler = async (event) => {
    event.preventDefault()

    try {
      if(state==='Sign up'){
        
        const {data} = await axios.post(backendUrl + '/api/user/register',{name,password,email})
        if(data.success)
        {
          localStorage.setItem('token',data.token)
          setToken(data.token)
        }else{
          toast.error(data.message)
        }
      }else{
         const {data} = await axios.post(backendUrl + '/api/user/login',{password,email})
        if(data.success)
        {
          localStorage.setItem('token',data.token)
          setToken(data.token)
        }else{
          toast.error(data.message)
        }
      }
      
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(()=>{
if (token) {
  navigate('/')
}
  },[token])

  return (
    <form className='min-h-[80vh] flex items-center justify-center bg-gray-50 py-12 px-4' onSubmit={onSubmitHandler}>
      <div className='bg-white rounded-2xl shadow-xl p-8 w-full max-w-md border border-gray-100'>
        <div className='text-center mb-8'>
          <p className='text-3xl font-bold text-gray-900 mb-2'>
            {state === 'Sign up' ? 'Create Account' : 'Login'}
          </p>
          <p className='text-gray-600'>
            Please {state === 'Sign up' ? 'create an account' : 'login'} to book an appointment
          </p>
        </div>

        {state === 'Sign up' && (
          <div className='mb-6'>
            <label className='block text-gray-700 font-medium mb-2'>Full Name</label>
            <input 
              type="text" 
              onChange={(e)=>setName(e.target.value)} 
              value={name}
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5f6FFF] focus:border-transparent outline-none transition-all'
              placeholder='Enter your full name'
              required
            />
          </div>
        )}

        <div className='mb-6'>
          <label className='block text-gray-700 font-medium mb-2'>Email</label>
          <input 
            type="email" 
            onChange={(e)=>setEmail(e.target.value)} 
            value={email}
            className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5f6FFF] focus:border-transparent outline-none transition-all'
            placeholder='Enter your email'
            required
          />
        </div>

        <div className='mb-8'>
          <label className='block text-gray-700 font-medium mb-2'>Password</label>
          <input 
            type="password" 
            onChange={(e)=>setPassword(e.target.value)} 
            value={password}
            className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5f6FFF] focus:border-transparent outline-none transition-all'
            placeholder='Enter your password'
            required
          />
        </div>

        <button type='submit' className='w-full bg-[#5f6FFF] text-white py-3 rounded-lg font-semibold hover:bg-[#4a5de8] transition-all duration-300 shadow-lg transform hover:scale-105 mb-6'>
          {state === 'Sign up' ? 'Create Account' : 'Login'}
        </button>

        <div className='text-center'>
          <p className='text-gray-600'>
            {state === 'Sign up' ? 'Already have an account?' : "Don't have an account?"}
            <span 
              className='text-[#5f6FFF] font-semibold cursor-pointer ml-2 hover:underline'
              onClick={() => setState(state === 'Sign up' ? 'Login' : 'Sign up')}
            >
              {state === 'Sign up' ? 'Login' : 'Sign up'}
            </span>
          </p>
        </div>
      </div>
    </form>
  )
}

export default Login
