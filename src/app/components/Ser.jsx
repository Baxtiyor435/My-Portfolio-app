import React from "react";
import { AiOutlineDeploymentUnit } from "react-icons/ai";
import { PiListStarFill } from "react-icons/pi";
import { MdMotionPhotosPause } from "react-icons/md";
import { IoCameraSharp } from "react-icons/io5";
import { FaPhotoVideo } from "react-icons/fa";

const services = [
  {
    icon: <AiOutlineDeploymentUnit className="text-[#5454D4]" />,
    bg: "bg-[#5454D4]/10",
    shadow: "hover:shadow-[#5454D4]/40",
    title: "Development",
    desc: "Create a platform with the best and coolest quality from us.",
  },
  {
    icon: <PiListStarFill className="text-[#F04037]" />,
    bg: "bg-[#F04037]/10",
    shadow: "hover:shadow-[#F04037]/40",
    title: "UI/UX Design",
    desc: "Create a platform with the best and coolest quality from us.",
  },
  {
    icon: <AiOutlineDeploymentUnit className="text-[#FEDC5A]" />,
    bg: "bg-[#FEDC5A]/10",
    shadow: "hover:shadow-[#FEDC5A]/40",
    title: "Graphik design",
    desc: "Create a platform with the best and coolest quality from us.",
  },
  {
    icon: <MdMotionPhotosPause className="text-[#FEDC5A]" />,
    bg: "bg-[#FEDC5A]/10",
    shadow: "hover:shadow-[#FEDC5A]/40",
    title: "Motion Graphik",
    desc: "Create a platform with the best and coolest quality from us.",
  },
  {
    icon: <IoCameraSharp className="text-[#5454D4]" />,
    bg: "bg-[#5454D4]/10",
    shadow: "hover:shadow-[#5454D4]/40",
    title: "Photography",
    desc: "Create a platform with the best and coolest quality from us.",
  },
  {
    icon: <FaPhotoVideo className="text-[#F04037]" />,
    bg: "bg-[#F04037]/10",
    shadow: "hover:shadow-[#F04037]/40",
    title: "Videography",
    desc: "Create a platform with the best and coolest quality from us.",
  },
];

const Ser = () => {
  return (
    <div className="w-full min-h-screen bg-[#19191B] px-6 md:px-12 lg:px-20 py-16">
      <h1 className="text-center text-white font-bold text-3xl sm:text-4xl lg:text-5xl max-w-2xl mx-auto leading-snug">
        The Service We Provide For You
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-12">
        {services.map((item, i) => (
          <div
            key={i}
            className={`w-full h-[300px] flex flex-col items-center justify-center gap-5 rounded-xl bg-[#1F1F23] 
                        transition-transform duration-300 hover:scale-105 hover:shadow-lg ${item.shadow}`}
          >
            <div
              className={`w-[69px] h-[69px] rounded-full ${item.bg} flex items-center justify-center text-[30px]`}
            >
              {item.icon}
            </div>
            <h1 className="text-white text-center font-semibold text-xl sm:text-2xl">
              {item.title}
            </h1>
            <p className="max-w-[300px] text-gray-400 text-center text-base sm:text-lg">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ser;
