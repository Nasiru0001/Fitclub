import React from "react";
import Github from "./assets/github.png";
import Instagram from "./assets/instagram.png";
import Linkedin from "./assets/linkedin.png";
import Logo from "./assets/logo.png";

const FooterSection = () => {
  return (
    <div className="relative z-10">
      <div className="blurs absolute top-20 left-70 rounded-[50%] blur-[250px] -z-10 w-md h-140 "></div>
      <div className="absolute top-20 right-70 rounded-[50%] bg-red-400 blur-[300px] -z-10 w-md h-140 "></div>
      <hr className=" text-white bg-white border-2" />
      <div className="py-32 space-y-16">
        <div className="flex space-x-18 items-center justify-center">
          <img className="w-10" src={Github} alt="" />
          <img className="w-10" src={Instagram} alt="" />
          <img className="w-10" src={Linkedin} alt="" />
        </div>
        <div className="flex items-center justify-center">
          <img className="w-48" src={Logo} alt="" />
        </div>
      </div>
    </div>
  );
};

export default FooterSection;
