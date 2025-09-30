import React from "react";
import Arrow from "../assets/arrow.svg";

function About() {
  return (
    <>
  <div className="bg-[#F2F4F8] flex flex-col lg:flex-row w-full px-4 md:px-10 lg:px-30 py-6 md:py-10 gap-4 md:gap-6 lg:gap-8">
  <div className="w-full lg:w-1/3 mb-6 lg:mb-0">
          <h1 className="lg:text-5xl tracking-tight font-bold md:text-3xl sm:text-2xl shrink-0">
            WHAT THEY ARE TALKING ABOUT?
          </h1>
          <p className="text-[#726F84] text-[12px] font-medium my-4">
            Trusted by more than 4,200 customers
          </p>
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-[#FFFFFF] flex items-center justify-center">
              <img className="w-4 h-4 " src={Arrow} alt="arrow" />
            </div>
            <div className="w-8 h-8 rounded-full bg-[#FFFFFF] flex items-center justify-center">
              <img className="w-4 h-4 rotate-180" src={Arrow} alt="arrow" />
            </div>
          </div>
        </div>
  <div className="w-full lg:w-1/3 bg-white px-4 md:px-6 py-6 md:py-8 shadow-[0_0_60px_0_rgba(0,0,0,0.12)] mb-6 lg:mb-0">
          <p className="text-[#726F84] text-[12px] font-medium">
            Lorem ipsum is simply free text dolor sit amet, consectetur notted
            adipisicing elit sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua.Lorem ipsum is simply free text dolor sit
            amet,consectetur notted adipisicing elit sed do eiusmod tempor
          </p>
          <h4 className="text-[#3C72FC] mt-4 text-[12px] font-bold ">TODD HIGGINS</h4>
          <h4 className="text-[#726F84] text-[8px] font-medium">CUSTOMER</h4>
        </div>
  <div className="w-full lg:w-1/3 bg-white px-4 md:px-6 py-6 md:py-8 shadow-[0_0_60px_0_rgba(0,0,0,0.12)]">
          <p className="text-[#726F84] text-[12px] font-medium">
            Lorem ipsum is simply free text dolor sit amet, consectetur notted
            adipisicing elit sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua.Lorem ipsum is simply free text dolor sit
            amet,consectetur notted adipisicing elit sed do eiusmod tempor
          </p>
          <h4 className="text-[#3C72FC] mt-4 text-[12px] font-bold ">TODD HIGGINS</h4>
          <h4 className="text-[#726F84] text-[8px] font-medium">CUSTOMER</h4>
        </div>
        <div></div>
      </div>
    </>
  );
}

export default About;
