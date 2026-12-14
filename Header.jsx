import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    
        <header className=" bg-amber-300 flex justify-between items-baseline-last px-25 py-5">
    <h1 className=" text-3xl font-bold">
      Gymso Fitness
    </h1>
    <nav>
      <ul className=" flex gap-10 font-semibold">
    <li><Link to="/">Home</Link></li>
    <li><Link to="/Products">Product</Link></li>
    <li><Link to="/About">About</Link></li>
    
    
    </ul>
    </nav>
  
  <button className=" bg-black text-white px-5 py-5 rounded-2xl">Contact us</button>
  </header>
  
  )
}

export default Header