import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext';

const Navbar = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
 
  const {token,setToken,userData} = useContext(AppContext)

  const logout = () =>{
    setToken(false)
      localStorage.removeItem('token')
    
  }


  const toggleMobileMenu = () => {
    setShowMobileMenu(!showMobileMenu);
  };

  const closeMobileMenu = () => {
    setShowMobileMenu(false);
  };

  return (
    <div className='flex justify-between items-center py-4 px-4 md:px-8 text-sm mb-5 border-b border-gray-200 bg-white shadow-sm relative'>
      <img 
        className='w-36 md:w-44 cursor-pointer transition-transform hover:scale-105 duration-200' 
        src={assets.logo} 
        alt="DocDec Logo" 
        onClick={() => navigate('/')}
      />
      
      {/* Desktop Navigation */}
      <ul className='hidden md:flex items-center gap-8 font-medium text-gray-700'>
        <li className='relative group'>
          <NavLink 
            to={'/'} 
            className={({isActive}) => 
              `py-2 transition-colors duration-200 ${isActive ? 'text-blue-600 font-semibold' : 'hover:text-blue-500'}`
            }
          >
            HOME
            <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full'></span>
          </NavLink>
        </li>
        
        <li className='relative group'>
          <NavLink 
            to={'/doctors'} 
            className={({isActive}) => 
              `py-2 transition-colors duration-200 ${isActive ? 'text-blue-600 font-semibold' : 'hover:text-blue-500'}`
            }
          >
            ALL DOCTORS
            <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full'></span>
          </NavLink>
        </li>
        
        <li className='relative group'>
          <NavLink 
            to={'/about'} 
            className={({isActive}) => 
              `py-2 transition-colors duration-200 ${isActive ? 'text-blue-600 font-semibold' : 'hover:text-blue-500'}`
            }
          >
            ABOUT
            <span className='absolute bottom-0 left-0 w-0 h-0.5  transition-all duration-300 group-hover:w-full' style={{backgroundColor: '#5f6FFF'}}></span>
          </NavLink>
        </li>
        
        <li className='relative group'>
          <NavLink 
            to={'/contact'} 
            className={({isActive}) => 
              `py-2 transition-colors duration-200 ${isActive ? 'text-blue-600 font-semibold' : 'hover:text-blue-500'}`
            }
          >
            CONTACT
            <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full'></span>
          </NavLink>
        </li>
      </ul>
      
      <div className='flex items-center gap-4'>
        {
        token && userData ? (
          <div 
            className='flex items-center gap-2 border border-gray-300 rounded-full px-3 py-1.5 cursor-pointer transition-all duration-200 hover:shadow-md hover:border-blue-300 relative'
            onClick={() => setShowMenu(!showMenu)}
          >
            <img className='w-8 h-8 rounded-full object-cover' src={userData.image} alt="Profile" />
            <img className={`w-2.5 transition-transform duration-200 ${showMenu ? 'rotate-180' : ''}`} src={assets.dropdown_icon} alt='' />
            
            {/* Dropdown Menu */}
            <div className={`absolute bg-white top-12 right-0 text-base text-gray-700 font-medium shadow-lg rounded-lg p-2 w-48 z-20 transition-all duration-300 ${showMenu ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
              <div className='flex flex-col gap-2 p-2'>
                <p 
                  onClick={() => {navigate('my-profile'); setShowMenu(false);}} 
                  className='px-3 py-2 rounded-md hover:bg-blue-50 hover:text-blue-600 cursor-pointer transition-colors'
                >
                  My Profile
                </p>
                <p 
                  onClick={() => {navigate('my-appointments'); setShowMenu(false);}} 
                  className='px-3 py-2 rounded-md hover:bg-blue-50 hover:text-blue-600 cursor-pointer transition-colors'
                >
                  My Appointments
                </p>
                <hr className='my-1' />
                <p 
                  onClick={logout} 
                  className='px-3 py-2 rounded-md hover:bg-red-50 hover:text-red-600 cursor-pointer transition-colors'
                >
                  Logout
                </p>
              </div>
            </div>
          </div>
        ) : (
          <button 
            onClick={() => navigate('/login')} 
            className='bg-blue-600 text-white px-6 py-2.5 rounded-full font-medium hidden md:block transition-all duration-200 hover:bg-blue-700 hover:shadow-md'
          >
            Create account
          </button>
        )}
        
        {/* Mobile Menu Button */}
        <button 
          className='md:hidden p-2 rounded-md hover:bg-gray-100 transition-colors'
          onClick={toggleMobileMenu}
        >
          {showMobileMenu ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>
      
      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-white shadow-lg z-30 transition-all duration-300 ${showMobileMenu ? 'opacity-100 visible' : 'opacity-0 invisible'}`}> 
        <div className='flex flex-col p-4 border-t border-gray-200'>
          <NavLink 
            to={'/'} 
            className={({isActive}) => 
              `py-3 px-4 transition-colors duration-200 rounded-lg ${isActive ? 'text-blue-600 font-semibold bg-blue-50' : 'hover:text-blue-500 hover:bg-gray-50'}`
            }
            onClick={closeMobileMenu}
          >
            HOME
          </NavLink>
          
          <NavLink 
            to={'/doctors'} 
            className={({isActive}) => 
              `py-3 px-4 transition-colors duration-200 rounded-lg ${isActive ? 'text-blue-600 font-semibold bg-blue-50' : 'hover:text-blue-500 hover:bg-gray-50'}`
            }
            onClick={closeMobileMenu}
          >
            ALL DOCTORS
          </NavLink>
          
          <NavLink 
            to={'/about'} 
            className={({isActive}) => 
              `py-3 px-4 transition-colors duration-200 rounded-lg ${isActive ? 'text-blue-600 font-semibold bg-blue-50' : 'hover:text-blue-500 hover:bg-gray-50'}`
            }
            onClick={closeMobileMenu}
          >
            ABOUT
          </NavLink>
          
          <NavLink 
            to={'/contact'} 
            className={({isActive}) => 
              `py-3 px-4 transition-colors duration-200 rounded-lg ${isActive ? 'text-blue-600 font-semibold bg-blue-50' : 'hover:text-blue-500 hover:bg-gray-50'}`
            }
            onClick={closeMobileMenu}
          >
            CONTACT
          </NavLink>
          
          {!token && (
            <button 
              onClick={() => {navigate('/login'); closeMobileMenu();}} 
              className='bg-blue-600 text-white py-3 px-4 rounded-lg font-medium mt-2 transition-all duration-200 hover:bg-blue-700'
            >
              Create account
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default Navbar