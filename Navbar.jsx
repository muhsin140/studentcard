import React, { useContext } from 'react'
import { themeContext } from '../App'


const Navbar = () => {

    const { theme, setTheme } = useContext(themeContext)
  return (
       <header className=' flex justify-between px-25 items-center h-[70px]' style={{ background: theme === "light" ? "white" ? "black", color: theme === "light" ? "black" ? "white" >
        
        
        </header>
  )
}

export default Navbar