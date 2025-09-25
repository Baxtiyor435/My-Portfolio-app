import React from 'react'

const Contact = () => {
  return (
    <div className="w-full min-h-[400px] bg-black px-6 md:px-20 py-10 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0">
      <h1 className="text-white font-bold text-[32px] sm:text-[48px] md:text-[60px] leading-[40px] sm:leading-[55px] md:leading-[70px] text-center md:text-left max-w-[826px]">
        Contact us for the service you want to use
      </h1>
      <button className="w-[180px] sm:w-[201px] h-[55px] sm:h-[60px] rounded-lg bg-[#5454D4] text-white text-[18px] sm:text-[20px] cursor-pointer hover:bg-[#4343b8] transition">
        Contact me
      </button>
    </div>
  )
}

export default Contact
