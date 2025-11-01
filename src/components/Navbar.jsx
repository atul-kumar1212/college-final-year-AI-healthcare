import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate();
  const [ token, setToken ] = useState(true);

  return (
    <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-gray-400'>
      <img className="w-44 cursor-pointer" src={assets.logo} alt="" />

      <ul className=" flex items-start gap-5 font-medium">
        <li><NavLink to="/" className="hover:underline">HOME</NavLink></li>
        <li><NavLink to="/about" className="hover:underline">ABOUT</NavLink></li>
        <li><NavLink to="/doctor" className="hover:underline">DOCTOR</NavLink></li>
        <li><NavLink to="/contact" className="hover:underline">CONTACT</NavLink></li>
      </ul>
      <div className="flex items-center gap-4">
        { token ?
         <div className="flex items-center cursor-pointer relative group">
          <img className="w-8 rounded-full" src={assets.profile_pic} alt="" />
          <img className="w-2.5" src={assets.dropdown_icon} alt="" />

          <div className="hidden group-hover:block absolute top-full right-0 translate-y-3 bg-white shadow-md rounded-md text-base font-medium text-gray-600 z-30">

            <div className="min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4">
              <p className="py-1">My profile</p>
              <p className="py-1">My appointment</p>
              <p className="py-1">Logout</p>
            </div>
          </div>
         </div>
         : <button onClick={() => navigate('/Login')} className="bg-blue-500 text-white py-3 px-6 rounded-full font-light hidden md:block font-size-4"> Create Account</button>}

      
      </div>
    </div>
  )
}

export default Navbar