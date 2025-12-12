import React from "react";
import emailjs from "@emailjs/browser";
import { useRef } from "react";

const JoinSection = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm("service_40ye0v7", "template_bdhtu35", form.current, {
        publicKey: "dSNIUMUBiwlQFKUsT",
      })
      .then(
        () => {
          console.log("SUCCESS!");
        },
        (error) => {
          console.log("FAILED...", error.text);
        }
      );
  };

  return (
    <div className="flex md:flex-row flex-col relative items-center md:justify-between justify-center md:ml-8 ml-0 md:mr-40 md:space-x-0 space-x-3  mr-0 md:space-y-0 space-y-10">
      <div className="border-3 border-r-2 rounded-[20%] w-56 border-orange absolute -top-3"></div>
      <h1 className="text-white md:text-left text-center md:text-6xl text-4xl font-bold leading-tight">
        {" "}
        <span
          className="text-transparent
           [-webkit-text-stroke-width:2px]
           [-webkit-text-stroke-color:white]"
        >
          READY TO{" "}
        </span>
        LEVEL UP <br className="md:block hidden" /> YOUR BODY{" "}
        <span
          className="text-transparent
           [-webkit-text-stroke-width:2px]
           [-webkit-text-stroke-color:white]"
        >
          WITH US?
        </span>
      </h1>
      <form ref={form} onSubmit={sendEmail}>
        <div className="md:px-14 py-5 px-7 bg-caloryCard space-x-6 flex items-center justify-center">
          <input
            type="email"
            name="user-email"
            id=""
            placeholder="Enter your Email Address Here"
            className="text-lightgray border-0 outline-0 md:w-50 w-40 "
          />
          <button className="bg-orange text-white font-bold px-5 py-2">
            Join Now
          </button>
        </div>
      </form>
    </div>
  );
};

export default JoinSection;
