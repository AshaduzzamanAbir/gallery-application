import React from "react";

const Hero = () => {
  return (
    <div className="max-w-screen-2xl h-[140px] mx-auto relative ">
      <img
        className="w-full h-full object-cover"
        src="https://images.unsplash.com/photo-1707406764233-96007c764e9a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fGJtdyUyMGhlYWRsaWdodHxlbnwwfHwwfHx8MA%3D%3D"
        alt=""
      />
      <div className="absolute top-0 left-0 w-full h-full opacity-50 bg-gray-700  flex flex-col justify-center items-center"></div>
      <div className="flex flex-col justify-center items-center absolute top-0 left-0 w-full h-full">
        <input
          type="text"
          className="bg-gray-100 text-gray-800 p-2 rounded-md outline-none w-1/3"
          placeholder="Enter text here"
        ></input>
      </div>
    </div>
  );
};

export default Hero;
