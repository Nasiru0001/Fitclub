import React from "react";
import { plansData } from "./data/plansData";
import WhiteTick from "./assets/whiteTick.png";
import RightArrow from "./assets/rightArrow.png";

const PlanSection = () => {
  return (
    <div className="mx-8 relative z-10">
      <div className="blurs absolute top-20 left-3 rounded-[50%] blur-[212px] -z-10 w-md h-140 "></div>
      <div className="blurs absolute top-20 right-3 rounded-[50%] blur-[212px] -z-10 w-md h-140 "></div>
      <div
        className="flex md:flex-row flex-col items-cente text-4xl md:text-6xl md:text-left text-center italic md:space-x-60 text-white gap-5
       font-bold"
      >
        <span
          className="text-transparent
           [-webkit-text-stroke-width:2px]
           [-webkit-text-stroke-color:white] text-center"
        >
          READY TO <br className="md:block hidden" /> START
        </span>
        <span className="">
          YOUR <br className="md:block hidden" />
          JOURNEY
        </span>
        <span
          className="text-transparent
           [-webkit-text-stroke-width:2px]
           [-webkit-text-stroke-color:white]"
        >
          NOW <br className="md:block hidden" />
          WITHUS
        </span>
      </div>

      <div className="flex md:flex-row flex-col md:space-x-20 space-x-0 md:space-y-0 space-y-20 md:mx-30 mt-20 relative z-10">
        {plansData.map((plans, i) => (
          <div
            key={i}
            className="plan px-6 py-7 w-full bg-caloryCard space-y-10 z-100 relative  "
          >
            {plans.icon}
            <p className="text-white text-xl font-bold">{plans.name}</p>
            <p className="text-6xl text-white font-bold">${plans.price}</p>

            <div className="space-y-5">
              {plans.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-4">
                  <img className="w-7" src={WhiteTick} alt="" />
                  <span className="text-white text-xl">{feature}</span>
                </div>
              ))}
            </div>

            <span className="text-white flex items-center gap-3 text-[17px]">
              See more benefits{" "}
              <img className="w-3 h-3" src={RightArrow} alt="" />
            </span>

            <button className="bg-white text-black w-full py-2 text-[16px] font-bold ">
              Join now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlanSection;
