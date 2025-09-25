import React from 'react'
import Image from 'next/image'
import me from '../../../public/Me.jpg'

const Main = () => {
  return (
    <div className="w-full min-h-screen bg-[#19191B] lg:pt-[100px] px-6 md:px-12 lg:px-20 flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10">
      
      {/* Left Section */}
      <div className="flex flex-col gap-5 text-center lg:text-left">
        <h1 className="font-bold text-[40px] sm:text-[50px] text-white md:text-[60px] lg:text-[80px] leading-[75px] max-w-[600px]">
          Build Your Awesome Platform
        </h1>
        <p className="text-[16px] sm:text-[18px] md:text-[20px] text-gray-400 max-w-[550px]">
          I am a passionate frontend developer who focuses on creating clean, modern, and user-friendly web applications. 
          My goal is to turn ideas into responsive and visually appealing designs while ensuring smooth functionality for users.
        </p>
       <a href="https://github.com/Baxtiyor435"><button className="w-[180px] sm:w-[200px] h-[50px] sm:h-[58px] bg-[#5454D4] rounded-lg font-semibold text-white cursor-pointer mt-6 mx-auto lg:mx-0">
          Resume
        </button></a>
      </div>

      {/* Right Section */}
      <div className="w-full lg:w-[55%] flex justify-center lg:justify-end">
        <Image
          src={me}
          alt="Me"
          className="rounded-xl grayscale hover:grayscale-0 object-cover w-full max-w-[500px] lg:max-w-[700px] h-auto"
          priority
        />
      </div>
    </div>
  )
}

export default Main
