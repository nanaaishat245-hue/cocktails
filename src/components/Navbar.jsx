import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
      <nav className='bg-white w-full h-20 shadow-sm'>
        <div className='max-w-6xl mx-auto px-5 flex justify-between items-center h-full '>
            {/* Logo Section */}
            <div className='logo '>
                <a href='/'>
                <h1 className='text-sky-500 font-bold text-2xl '>COCKTAIL APP</h1>
                </a>
            </div>
        
        {/* navigation link */}
        <ul className='flex items-center space-x-8 font-semibold text-lg'> 
            <li>
               <NavLink  to="/"  className={({  isActive}) =>
               `transition-colors duration-200 ${isActive ? "text-sky-500" : "text-black hover:text-sky-500" }`
            }
            >Home</NavLink>
            </li>

            <li>
               <NavLink to="/about" 
                 className={({ isActive }) => `transition-colors duration-200 ${ isActive ? "text-sky-500" : "text-black hover:text-sky-500" }`}>About</NavLink>
            </li>

            <li>
               <NavLink to="/products"  className={({ isActive }) => `transition-colors duration-200 ${isActive ? "text-sky-500" : "text-black hover:text-sky-500" }`}>Products</NavLink>
            </li>
        </ul>
        </div>
      </nav>
  )
}

export default Navbar;
