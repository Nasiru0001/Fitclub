import React, { useState } from "react";
import { testimonialsData } from "./data/testimonialsData";
import RightArrow from "./assets/rightArrow.png";
import LeftArrow from "./assets/leftArrow.png";

const TestimonialSection = () => {
  const [selected, setselected] = useState(0);
  const tlength = testimonialsData.length;
  return (
    <div className="mx-8 flex md:flex-row flex-col ">
      <div className="flex-1 space-y-6">
        <p className="uppercase text-xl text-orange font-bold">Testimonials</p>
        <h1 className="text-white md:text-6xl text-5xl font-bold md:leading-28 leading-normal">
          {" "}
          <span
            className="text-transparent
           [-webkit-text-stroke-width:2px]
           [-webkit-text-stroke-color:white]"
          >
            WHAT THEY
          </span>{" "}
          <br /> SAY ABOUT US
        </h1>
        <span className="text-white leading-11 text-xl tracking-[0.14em]">
          {testimonialsData[selected].review}
        </span>{" "}
        <br />
        <div className="mt-10 text-xl">
          <span className="text-orange ">
            {testimonialsData[selected].name}
          </span>

          <span className="text-white">
            {" "}
            - {""}
            {testimonialsData[0].status}
          </span>
        </div>
      </div>

      <div className="flex-1 relative">
        <div className="flex items-center justify-center">
          <div className="md:block hidden w-72 h-96 absolute top-5 left-32 border border-orange"></div>
          <div className="md:block hidden w-72 h-92 absolute top-20 left-52 bg-orange"></div>
          <img
            className="w-80 h-96 md:absolute relative md:top-10 top-5 md:left-40 content-center self-center"
            src={testimonialsData[selected].image}
            alt=""
          />
        </div>

        <div className="md:absolute relative md:bottom-0 -bottom-13  flex justify-center items-center flex-row gap-5">
          <img
            className="w-7 cursor-pointer "
            src={LeftArrow}
            alt=""
            onClick={() =>
              selected === 0
                ? setselected(tlength - 1)
                : setselected((prev) => prev - 1)
            }
          />
          <img
            className="w-7 cursor-pointer  "
            src={RightArrow}
            onClick={() =>
              selected === tlength - 1
                ? setselected(0)
                : setselected((prev) => prev + 1)
            }
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default TestimonialSection;
