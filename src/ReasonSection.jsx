import React from "react";
import Image1 from "./assets/image1.png";
import Image2 from "./assets/image2.png";
import Image3 from "./assets/image3.png";
import Image4 from "./assets/image4.png";
import Tick from "./assets/tick.png";
import Adidas from "./assets/adidas.png";
import NB from "./assets/nb.png";
import Nike from "./assets/nike.png";
const ReasonSection = () => {
  return (
    <div className="flex md:flex-row flex-col mx-8 grid-cols-2 gap-10">
      <div className="grid grid-cols-3 auto-rows-fr flex-1 gap-4 w-full h-full">
        <img
          className=" block md:object-cover object-center row-start-1 row-end-3 w-80 h-130 "
          src={Image1}
          alt=""
        />
        <img
          className=" w-full h-full  
          col-span-2 col-end-4 "
          src={Image2}
          alt=""
        />
        <img
          className="  w-[20rem] h-62 object-cover  col-start-2 col-end-3 row-start-2 row-end-3"
          src={Image3}
          alt=""
        />
        <img
          className="  w-full h-62 object-cover col-start-3 col-end-4 row-start-2 row-end-3"
          src={Image4}
          alt=""
        />
      </div>

      <div className="flex-1 space-y-7">
        <p className="text-orange text-xl font-bold">SOME REASONS</p>
        <h1 className="text-white text-6xl font-bold">
          {" "}
          <span
            className=" text-transparent
           [-webkit-text-stroke-width:2px]
           [-webkit-text-stroke-color:white]"
          >
            WHY
          </span>{" "}
          CHOOSE US?
        </h1>

        <div className="space-y-5">
          <span className="text-xl font-bold text-white flex  gap-5 ">
            <img className="w-10" src={Tick} alt="" />
            OVER 14O+ EXPERT COACHS
          </span>

          <span className="text-xl font-bold text-white flex  gap-5">
            <img className="w-10" src={Tick} alt="" />
            TRAIN SMARTER AND FASTER THAN BEFORE
          </span>

          <span className="text-xl font-bold text-white flex  gap-5">
            <img className="w-10" src={Tick} alt="" />1 FREE PROGRAM FOR NEW
            MEMMBER
          </span>

          <span className="text-xl font-bold text-white flex  gap-5">
            <img className="w-10" src={Tick} alt="" />
            RELIABLE PARTNER
          </span>
        </div>

        <div className="gap-2.5">
          <p className="text-lightgray text-xl">OUR PARTNERS</p>
          <div className="flex space-x-5 mt-6">
            <img className="w-14" src={NB} alt="" />
            <img className="w-14" src={Adidas} alt="" />
            <img className="w-14" src={Nike} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReasonSection;
