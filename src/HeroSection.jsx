"use client";
import React from "react";
import Header from "./Header";
import Heart from "./assets/heart.png";
import HeroImg from "./assets/hero_image.png";
import HeroBackImg from "./assets/hero_image_back.png";
import Calories from "./assets/calories.png";
import { motion } from "motion/react";

const HeroSection = () => {
  const transition = { type: "spring", duration: 3 };
  const mobile = window.innerHeight <= 768 ? true : false;
  return (
    <div className="flex justify-between md:flex-row flex-col ">
      <div
        className="flex-3 sm:w-full relative z-[999999999999999999999999999999999]"
        id="right-hero"
      >
        <Header />

        <div className="blurs absolute top-0 left-3 rounded-[50%] blur-[200px] -z-10 w-md h-140 "></div>

        <div className="md:ml-8 md:mt-20 mt-10">
          <div className="md:mt-20 md:justify-left md:items-start flex flex-col items-center justify-center">
            <div className=" md:w-fit w-80 z-20 flex px-4 py-5  rounded-full bg-appColor text-white text-[17px] relative">
              <motion.div
                initial={{ left: mobile ? "178px" : "280px" }}
                whileInView={{ left: "8px" }}
                transition={{ ...transition, type: "tween" }}
                className="absolute rounded-full px-4 py-7 w-24 bg-orange md:top-1.5 top-0.5 left-2 -z-10"
              ></motion.div>

              <p className="md:text-xl text-[14px]">
                THE BEST FITNESS CLUB IN THE TOWN
              </p>
            </div>
          </div>

          <div className="mt-8 md:text-left text-center">
            <h1 className="md:text-8xl text-6xl leading-normal font-bold text-white">
              <span
                className=" text-transparent 
           [-webkit-text-stroke-width:2px] 
           [-webkit-text-stroke-color:white]"
              >
                SHAPE
              </span>{" "}
              YOUR <br /> IDEAL BODY
            </h1>

            <p className="mt-5 md:mx-0 mx-20 md:text-[22px] text-xl text-white md:leading-tight leading-normal ">
              In here we will help you to shape and build your ideal body and
              live your life to <br className="md:block hidden" /> fullest
            </p>
          </div>

          <div className="flex md:justify-start justify-center md:items-start items-center gap-10 mt-7">
            <div className="flex flex-col items-center">
              <h4 className="text-white md:text-4xl text-2xl ">+ 140</h4>
              <p className="text-lightgray text-center md:text-[17px] text-[14px] font-extralight">
                EXPERT <br className="md:hidden block" />
                COACHES
              </p>
            </div>

            <div className="flex flex-col items-center">
              <h4 className="text-white md:text-4xl text-2xl ">+ 978</h4>
              <p className="text-lightgray text-center md:text-[17px] text-[14px] font-extralight">
                MEMBERS
                <br className="md:hidden block" /> JOINED
              </p>
            </div>

            <div className="flex flex-col items-center">
              <h4 className="text-white md:text-4xl text-2xl ">+ 50</h4>
              <p className="text-lightgray text-center md:text-[17px] text-[14px] font-extralight">
                FITNESS
                <br className="md:hidden block" /> PROGRAMS
              </p>
            </div>
          </div>

          <div className="md:my-7 my-10 md:text-left text-center space-x-4">
            <button className="cursor-pointer text-white bg-orange md:px-6 md:py-2 px-8 py-3">
              Get Started
            </button>
            <button className="cursor-pointer text-white border-orange border-3 md:px-6 md:py-2 px-8 py-3 outline-0">
              Learn More
            </button>
          </div>
        </div>

        <motion.div
          initial={{ x: "200px" }}
          whileInView={{ x: "0" }}
          transition={{ ...transition, type: "tween" }}
          className="absolute md:bottom-16 -bottom-112 right-50 flex bg-darkGrey p-4 rounded-xl md:gap-10 gap-2 z-999999999999"
        >
          <img className="md:h-28 md:w-14 h-14 w-7 " src={Calories} alt="" />
          <div>
            <span className="md:text-[17px] text-sm md:leading-tight leading-0 text-lightgray">
              Calories <br className="md:block hidden" /> burned
            </span>
            <p className="md:text-2xl text-[17px] text-white">
              220 <br className="md:block hidden" /> Kcal
            </p>
          </div>
        </motion.div>
      </div>

      <div
        className="flex-1 md:bg-orange background-none relative z-100 "
        id="left-hero"
      >
        <button className=" p-3 text-black text-[17px] font-bold bg-white absolute top-10 md:right-14 right-5 cursor-pointer">
          Join Now
        </button>

        <motion.div
          initial={{ x: "-50px" }}
          whileInView={{ x: "0" }}
          transition={{ transition }}
          className="absolute md:top-40 top-10 md:right-24 right-64  bg-darkGrey md:py-7 md:px-5 py-5 px-3 rounded-sm z-10 "
        >
          <img src={Heart} className="md:w-10 w-5" alt="" />
          <p className="my-3 text-gray md:text-xl text-[17px] ">Heart Rate</p>
          <p className="text-white md:text-3xl text-xl">116 bpm</p>
        </motion.div>

        <img
          src={HeroImg}
          className="md:absolute relative md:max-w-[460px] max-w-68  md:top-52 top-14 md:right-44 -right-24 z-50"
          alt=""
        />
        <motion.img
          initial={{ x: 300 }}
          whileInView={{ x: 0 }}
          transition={{ transition }}
          src={HeroBackImg}
          className="absolute md:w-80 w-50 top-14 md:right-96 right-40 "
          alt=""
        />
      </div>
    </div>
  );
};

export default HeroSection;
