import React, { useState, useEffect } from "react";
import icon from "../assets/brainstorming.svg";

function Footer() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [counts, setCounts] = useState([0, 0, 0, 0]);

  useEffect(() => {
    const target = 420;
    const duration = 1200; // ms
    const steps = 60;
    const increment = target / steps;
    let current = [0, 0, 0, 0];
    let step = 0;
    const interval = setInterval(() => {
      step++;
      current = current.map(() => Math.min(Math.round(step * increment), target));
      setCounts([...current]);
      if (step >= steps) clearInterval(interval);
    }, duration / steps);
    return () => clearInterval(interval);
  }, []);
  return (
    <>
      <div className="bg-[#07122DFA] w-full flex flex-col lg:flex-row px-4 md:px-10 lg:px-48 pt-8 md:pt-16 pb-20 md:pb-40 items-center mb-10 md:mb-20 relative">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`w-full lg:w-1/4 flex-col${i < 3 ? ' border-r-2 border-r-[#707070B2]' : ''} text-center mb-8 lg:mb-0`}>
            <div className="bg-[#06050C] w-18 h-18 flex flex-col items-center justify-center mx-auto">
              <img className="h-14 w-14" src={icon} alt="icon" />
            </div>
            <p className="text-[#FFFFFF] text-[28px] font-bold">{counts[i]}</p>
            <p className="text-[#FFFFFF] text-[7px] font-medium">
              ONSULTING SOLUTIONS
            </p>
          </div>
        ))}
      </div>
      <div className="w-full md:w-4/5 bg-[#FFFFFF] absolute flex flex-col md:flex-row -mt-16 md:-mt-30 left-1/2 transform -translate-x-1/2 mx-auto">
        {[0, 1, 2].map((idx) => {
          const isActive = activeIndex === idx;
          const noneActive = activeIndex === null;
          return (
            <div
              key={idx}
              className={`h-16 md:h-20 w-full md:w-1/3 flex font-bold  items-center text-[12px] justify-center mx-auto ${
                isActive
                  ? "shadow-[0_10px_61px_0px_rgba(0,0,0,0.16)]"
                  : "shadow-[0_1px_10px_0px_rgba(0,0,0,0.16)]"
              } mb-4 md:mb-0`}
              onClick={() => setActiveIndex(idx)}
              style={{ cursor: "pointer" }}
            >
              <p
                style={{
                  color: noneActive ? "black" : isActive ? "#3C72FC" : "black",
                }}
              >
                BUSINESS GROWTH
              </p>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default Footer;
