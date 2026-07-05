import React from 'react'
import { FaUserCircle } from 'react-icons/fa'
const Navbar = () => {
  return (
    <nav className="bg-white shadow-md h-16 px-8 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">
            EMS
        </h1>
        <div className="flex items-center gap-3">
            <span>
                Admin
            </span>
            <FaUserCircle size={32}/>
        </div>

    </nav>
  )
}

export default Navbar
