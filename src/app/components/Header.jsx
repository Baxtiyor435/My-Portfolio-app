import React from 'react'
import Image from 'next/image'
import logo from '../../../public/Logo.png'
import { MdFormatListBulleted } from "react-icons/md";
const Header = () => {
  return (
    <div className="w-full h-30 bg-[#19191B]">
       <header className="w-full h-30 lg:px-20 md:px-10 px-5 flex items-center justify-between ">
       <Image src={logo} alt="" />
       <div className="flex gap-10 items-center">
        <h1 className="text-white md:text-[18px] text-[15px] hover:text-[#5454D4] cursor-pointer sm:block hidden">Home</h1>
        <h1 className="text-white md:text-[18px] text-[15px] hover:text-[#5454D4] cursor-pointer sm:block hidden">Resume</h1>
        <h1 className="text-white md:text-[18px] text-[15px] hover:text-[#5454D4] cursor-pointer sm:block hidden">My Project</h1>
        <h1 className="text-white md:text-[18px] text-[15px] hover:text-[#5454D4] cursor-pointer sm:block hidden">About me</h1>
       </div>
       <button className="w-[157px] h-[44px]  border border-white text-white rounded-lg cursor-pointer md:block hidden">Contact us</button>
       <MdFormatListBulleted className="text-white text-2xl sm:hidden block cursor-pointer"/>
       </header>
    </div>
  )
}

export default Header