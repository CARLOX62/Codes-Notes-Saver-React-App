import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="flex flex-row gap-6 place-content-evenly p-4 bg-gray-200 shadow-md">
      
      <NavLink
        to="/"
        className="px-6 py-2 rounded-xl font-semibold text-gray-700
                   hover:bg-indigo-500 hover:text-white
                   transition-all duration-300 hover:scale-105"
      >
        Home
      </NavLink>

      <NavLink
        to="/pastes"
        className="px-6 py-2 rounded-xl font-semibold text-gray-700
                   hover:bg-indigo-500 hover:text-white
                   transition-all duration-300 hover:scale-105"
      >
        Paste
      </NavLink>

    </div>
  )
}

export default Navbar
