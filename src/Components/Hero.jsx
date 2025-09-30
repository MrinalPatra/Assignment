import React, { useState } from "react";
import Icon1 from "../assets/1..svg";
import Icon2 from "../assets/2..svg";
import Icon3 from "../assets/3..svg";
import Icon4 from "../assets/4..svg";
import Check from "../assets/check.svg";

function Hero() {
  const [expandedIdx, setExpandedIdx] = useState(null);
  const answers = [
    "There are many variations of passages the majority have suffered alteration in some fo injected humour, or randomised words believable.",
    "There are many variations of passages the majority have suffered alteration in some fo injected humour, or randomised words believable.",
    "There are many variations of passages the majority have suffered alteration in some fo injected humour, or randomised words believable.",
    "There are many variations of passages the majority have suffered alteration in some fo injected humour, or randomised words believable."
  ];
  return (
    <>
      <div className="py-[40px] px-4 sm:px-8 md:px-12 lg:px-20 xl:px-32">
        <h2 className="text-center text-[20px] sm:text-[24px] font-bold tracking-tight">
          QUESTION ANSWERS
        </h2>
        <p className="text-center text-[12px] sm:text-[14px] tracking-tight text-[#8F8DA0]">
          We help our clients renew their business
        </p>
        <div className="flex flex-col lg:flex-row mx-auto max-w-6xl lg:gap-5">
          <div className="w-full lg:w-1/2 lg:pl-24 py-8 sm:py-12">
            {[{
              icon: Icon1,
              text: "THINK AHEAD AND BOOST YOUR BUSINESS?"
            }, {
              icon: Icon2,
              text: "HOW CONSULTANCY EXPERTS WORK?"
            }, {
              icon: Icon3,
              text: "WHAT IS THE BEST ADVICE FOR GROWTH?"
            }, {
              icon: Icon4,
              text: "WHAT IS THE BEST ADVICE FOR GROWTH?"
            }].map((item, idx) => (
              <div key={idx}>
                <div className={`flex justify-between items-center h-[50px] max-w-full sm:max-w-[500px] ${expandedIdx === idx ? 'bg-white shadow-[0_0px_30px_0px_rgba(0,0,0,0.06)]' : 'bg-[#F2F4F8]'} mb-2 shadow-3xl px-4 sm:px-5`}>
                  <div className="flex gap-2 items-center">
                    <img className="w-[12px] h-[12px]" src={item.icon} alt="icon" />
                    <p className="text-[12px] font-medium tracking-tight">
                      {item.text}
                    </p>
                  </div>
                  <button
                    className="text-[#3C72FC] text-xl font-bold focus:outline-none"
                    onClick={() => setExpandedIdx(expandedIdx === idx ? null : idx)}
                  >
                    {expandedIdx === idx ? "-" : "+"}
                  </button>
                </div>
                {expandedIdx === idx && (
                  <div className="bg-[#FFFFFF] max-w-full sm:max-w-[500px] -mt-4 mb-2 shadow-3xl px-4 sm:px-5 py-3 animate-fade-in">
                    <p className="text-[12px] text-[#726F84]">{answers[idx]}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="w-full lg:w-1/2 sm:w-1/2 lg:pr-24 pt-8 sm:pt-12 flex flex-col justify-center ">
            <div className="flex flex-col-reverse sm:flex-row justify-between lg:items-end  ">
              <div className="w-full sm:w-9/10 pr-0 sm:pr-8 shrink-0">
                <div className="flex items-center gap-2 mb-2">
                  <img className="w-[10px] h-[10px]" src={Check} alt="check" />
                  <p className="text-[12px] sm:text-[13px]">
                    Nsectetur cing elit.
                  </p>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <img className="w-[10px] h-[10px]" src={Check} alt="check" />
                  <p className="text-[12px] sm:text-[13px]">
                    Suspe ndisse suscipit sagittis leo.
                  </p>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <img className="w-[10px] h-[10px]" src={Check} alt="check" />
                  <p className="text-[12px] sm:text-[13px]">
                    Entum estibulum dignissim posuere.
                  </p>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <img className="w-[10px] h-[10px]" src={Check} alt="check" />
                  <p className="text-[12px] sm:text-[13px]">
                    If you are going to use a passage
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <img className="w-[10px] h-[10px]" src={Check} alt="check" />
                  <p className="text-[12px] sm:text-[13px]">
                    If you are going to use a passage test data.
                  </p>
                </div>
              </div>
              <div className="bg-[#3C72FC] w-3/10 sm:w-7/10 h-[100px] lg:w-3/10 lg:h-[100px] sm:h-[100px] shrink-0 text-[#FFFFFF] text-center py-2 mb-4 sm:mb-0 sm:mr-4  flex flex-col justify-center items-center">
                <p className="font-extrabold text-[28px] sm:text-[32px]">30</p>
                <p className="text-[8px] sm:text-[10px]">Years </p>
                <p className="text-[8px] sm:text-[10px]">of Experience</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
