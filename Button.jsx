import React, { useContext } from 'react'
import { myContext } from '../App'

const Button = () => {

    const { buttonColor, buttonText } = useContext(myContext)

    console.log(buttonColor, buttonText);
    
  return (
    <button className=' text-white px-4 py-2' style={{backgroundColor:buttonColor}}>
       {buttonText} 
    </button>

  )
}

export default Button