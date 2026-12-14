
import React from 'react'

const Hero = () => {
  return (
    <section className=" relative bg-[url('public/pngtree-rows-of-dumbbells-in-the-gym-image_15662386.jpg')] bg-cover h-screen">
        <div className=" absolute h-full w-full bg-black opacity-50"></div>
        <div className=" absolute flex justify-center items-center h-full w-full z-1">
        <h1 className=" text-white font-bold">UPGRADE YOUR BODY AT GYMSO FITNESS</h1>
        <button className=' text-white '>Get Started</button>
        </div>

        

    </section>
  )
}

export default Hero