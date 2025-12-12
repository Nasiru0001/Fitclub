import React from "react";
import { programsData } from "./data/programsData";
import RightArrow from "./assets/rightArrow.png";
const ProgramSection = () => {
  return (
    <div className="mx-8" id="program">
      <div className="text-white text-5xl md:text-6xl md:text-left text-center flex md:flex-row flex-col items-center md:gap-24 gap-5  italic font-bold">
        <h2
          className="text-transparent
           [-webkit-text-stroke-width:2px]
           [-webkit-text-stroke-color:white] "
        >
          EXPLORE OUR
        </h2>
        <h2>PROGRAMS</h2>
        <h2
          className="text-transparent
           [-webkit-text-stroke-width:2px]
           [-webkit-text-stroke-color:white]"
        >
          TO SHAPE YOU
        </h2>
      </div>

      <div className="flex md:flex-row flex-col justify-center mt-10 gap-7">
        {programsData.map((program, index) => (
          <div
            key={index}
            className="programs-card text-white flex flex-col md:w-[25%] w-full cursor-pointer px-10 py-10 bg-caloryCard gap-7 "
          >
            <span className="fill-white">{program.image}</span>
            <h1 className="text-[22px] font-bold">{program.heading}</h1>
            <p className="program-details text-[17px] leading-8">
              {program.details}
            </p>
            <span className="text-xl flex items-center gap-10 cursor-pointer">
              Join Now <img className="w-5" src={RightArrow} alt="" />{" "}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgramSection;
