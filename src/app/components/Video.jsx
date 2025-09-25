import React from 'react'

const Video = () => {
  return (
    <div className="w-full bg-[#19191B] px-6 md:px-12 lg:px-20 py-16 flex flex-col items-center lg:items-start">
      <h1 className="font-bold text-white text-[32px] sm:text-[40px] md:text-[50px] lg:text-[60px] leading-tight max-w-[600px] text-center lg:text-left">
        Why Enver Is The Best Choice?
      </h1>
      <div className="w-full max-w-[1257px] mt-10 aspect-video rounded-xl overflow-hidden">
        <iframe
          className="w-full h-full"
          src="https://www.youtube.com/embed/piKJOD2s8KY"
          title="Give me 180 secs and CODING will be your addiction."
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  )
}

export default Video
