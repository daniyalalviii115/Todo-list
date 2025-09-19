import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-violet-700 mb-3 w-full flex justify-between items-center text-white'>
      <div className="logo p-2 text-2xl font-bold hover:text-gray-400 cursor-pointer duration-200">ITask</div>

      <ul className='flex gap-2 justify-end p-2 text-xl'>
        <li className='cursor-pointer hover:font-bold transition-all duration-200'>Home</li>
        <li className='cursor-pointer hover:font-bold transition-all duration-200'>Your Task</li>
      </ul>
    </nav>
  )
}

export default Navbar
