import React from "react";

const Hero = () => {
  return (
    <>
      <div>
        <div
          className="main-container h-screen flex flex-col lg:justify-center items-start lg:py-12
          max:lg:pt-40"
        >
          <h1
            className="text-3xl lg:text-[3.2vw] uppercase font-heading 
               font-semibold"
          >
            John Deo
          </h1>
          <h2 className="text-6xl lg:text-[8vw] font-heading font-bold leading-none tracking-tighter
          mt-3 mb-6">
            Web Developer <br /> & <span className='text-stroke'>Designer</span>{" "}
          </h2>
        </div>
      </div>
    </>
  );
};

export default Hero;
