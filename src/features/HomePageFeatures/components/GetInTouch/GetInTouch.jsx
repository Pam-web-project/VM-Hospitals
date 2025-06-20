import React from "react";
import Hospital_video from "@src/assets/videos/0_Medical_Hospital_1920x1080.mp4";
import NewButton from "@src/components/common/NewButton.jsx";
import { GIT } from "@src/features/HomePageFeatures/Constants/constants.js";
import { Element } from "react-scroll";

const GetInTouch = () => {
  return (
    <Element name="contact">
      <section className="relative flex justify-center items-center w-full min-h-screen px-4 md:px-12 lg:px-24 py-20 text-center overflow-hidden">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={Hospital_video} type="video/mp4" />
        </video>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-black/20 to-transparent z-10" />
        <div className="relative z-20 w-full max-w-5xl flex flex-col items-center justify-center gap-6 mt-50">
          <header className="w-full">
            <h2 className="text-white text-xl md:text-2xl font-medium tracking-wide">
              {GIT.GET_IN_TOUCH}
            </h2>
            <h1 className="text-white text-3xl md:text-5xl font-semibold leading-snug mt-4">
              {GIT.TAG1}
              <span className="block mt-2">{GIT.TAG2}</span>
            </h1>
          </header>
          <NewButton className="mt-6">{GIT.CONTACT_US}</NewButton>
        </div>
      </section>
    </Element>
  );
};

export default GetInTouch;
