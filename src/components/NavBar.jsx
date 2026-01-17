import React from 'react'

const NavBar = () => {
  return (
    <nav className='flex items-center justify-between bg-slate-600 w-full h-20 text-white px-20'>
      <div className="heading font-bold text-3xl text-green-500">
        <h1>Passowrd Manager</h1>
      </div>
      <ul>
        <li className='flex gap-4 text-lg'>
            <a className='hover:scale-110' href="/">Home</a>
            <a className='hover:scale-110' href="#">About</a>
            <a className='hover:scale-110' href="#">Contact</a>
        </li>
      </ul>
    </nav>
  )
}

export default NavBar
