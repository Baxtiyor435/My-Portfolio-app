"use client";
import React, { useState } from "react";
import Image from "next/image";
import me from "../../../public/port1.png";
import me2 from "../../../public/port2.png";
import me3 from "../../../public/port3.png";

const Port = () => {
  const images = [me, me2, me3];
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="w-full min-h-screen bg-[#19191B] px-6 md:px-20 py-10">
      <h1 className="text-white font-bold text-[32px] md:text-[58px]">
        Our Awesome Portofolio
      </h1>

      {/* Desktop */}
      <div className="hidden md:flex justify-between">
        <div className="w-[384px] h-[301px] bg-[#1E1E20] flex items-center justify-center rounded-2xl mt-[100px]">
          <Image
            src={me}
            alt="port1"
            className="w-[336px] h-[253px] object-cover"
          />
        </div>
        <div className="w-[384px] h-[301px] bg-[#1E1E20] flex items-center justify-center rounded-2xl mt-[220px]">
          <Image
            src={me2}
            alt="port2"
            className="w-[336px] h-[253px] object-cover"
          />
        </div>
        <div className="w-[384px] h-[301px] bg-[#1E1E20] flex items-center justify-center rounded-2xl mt-[320px]">
          <Image
            src={me3}
            alt="port3"
            className="w-[336px] h-[253px] object-cover"
          />
        </div>
      </div>

      {/* Mobile slider */}
      <div className="md:hidden flex flex-col items-center mt-10">
        <div className="w-[320px] h-[260px] bg-[#1E1E20] flex items-center justify-center rounded-2xl">
          <Image
            src={images[current]}
            alt={`slide-${current}`}
            className="w-[280px] h-[220px] object-cover"
          />
        </div>

        {/* Controls */}
        <div className="flex justify-between w-[200px] mt-6">
          <button
            onClick={prevSlide}
            className="text-white text-3xl px-4 py-2 bg-[#2A2A2D] rounded-full hover:bg-[#3a3a3d]"
          >
            &lt;
          </button>
          <button
            onClick={nextSlide}
            className="text-white text-3xl px-4 py-2 bg-[#2A2A2D] rounded-full hover:bg-[#3a3a3d]"
          >
            &gt;
          </button>
        </div>
      </div>
    </div>
  );
};

export default Port;
