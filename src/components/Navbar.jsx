import React from 'react'
import logo from '../assets/logo.png'
import search_icon from '../assets/search_icon.svg'
import bell_icon from '../assets/bell_icon.svg'
import profile_img from '../assets/profile_img.png'
import caret_icon from '../assets/caret_icon.svg'

const Navbar = () => {
  return (
    <section className='navbar flex items-center w-full py-5 px-[6%] justify-between fixed text-sm text-[#e5e5e5] bg-[linear-gradient(180deg,rgba(0,0,0,0.7)_10%,transparent)] z-10 '>
      <div className="navbar-left flex items-center gap-12  ">
        <img src={logo} alt="" className=' w-[90px] ' />
        <ul className='flex gap-5 list-none '>
          <li className=' cursor-pointer '>Home</li>
          <li className=' cursor-pointer '>TV Shows</li>
          <li className=' cursor-pointer '>Movies</li>
          <li className=' cursor-pointer '>New & Popular</li>
          <li className=' cursor-pointer '>My List</li>
          <li className=' cursor-pointer '>Browse by Language</li>
        </ul>
      </div>
      <div className="navbar-right flex gap-5 items-center">
        <img src={search_icon} alt="" className=' w-5 cursor-pointer ' />
        <p>Children</p>
        <img src={bell_icon} alt="" className=' w-5 cursor-pointer ' />
        <div className="navbar-profile flex items-center cursor-pointer gap-2.5 relative group ">
          <img src={profile_img} alt="" className='w-9 rounded' />
          <img src={caret_icon} alt="" />
          <div className="dropdown absolute top-full right-0 w-max bg-[#191919] px-5 py-4 rounded-sm underline z-10 hidden group-hover:block ">
            <p className=' text-sm cursor-pointer ' >Sign Out of Netflix</p>
          </div>
        </div>
      </div>
      
    </section>
  )
}

export default Navbar
