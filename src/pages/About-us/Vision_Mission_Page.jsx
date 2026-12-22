import React from "react";

export const Vision_Mission_Page = () => {
  return (
    <div className="p-5 md:p-20 lg:p-5">
      <div className="w-full lg:w-[1100px] mx-auto flex flex-col gap-5">
        <div className="relative about-us-vision-image flex flex-col lg:flex-row items-center gap-3 w-full h-[220px] text-white p-4 lg:px-20 rounded-xl">
          <span className="font-bold text-[30px] lg:text-[45px] w-full lg:w-[40%] z-10">
            OUR VISION
          </span>
          <span className="text-[16px] md:text-[18px] lg:text-lg w-full lg:w-[65%] z-10">
            To become one of Africa’s leading exhibition, event infrastructure,
            printing, and brand experience companies, recognised for innovation,
            excellence, and exceptional service delivery.
          </span>

          <div className="absolute top-0 left-0 bg-black/70 w-full h-full rounded-xl"></div>
        </div>
        <div className="relative about-us-mision-image flex flex-col lg:flex-row items-center md:items-start lg:items-center gap-3 w-full h-[220px] text-white p-4 lg:px-20 rounded-xl">
          <span className="font-bold text-[30px] w-full lg:text-[45px] lg:w-[40%] z-10">
            OUR MISION
          </span>
          <span className="text-lg lg:w-[65%] z-10 md:text-[18px]">
            To empower businesses and organisations with creative, reliable, and
            professionally executed exhibition and branding solutions that
            enhance visibility, strengthen brand identity, and create memorable
            experiences.
          </span>
          <div className="absolute top-0 left-0 bg-black/70 w-full h-full rounded-xl"></div>
        </div>

        <div className="relative about-us-promise-image flex flex-col lg:flex-row items-center gap-3 w-full h-[220px] text-white p-4 lg:px-20 rounded-xl">
          <span className="font-bold text-[30px] lg:text-[45px] w-full lg:w-[40%] z-10">
            OUR PROMISE
          </span>
          <span className="text-[16px] md:text-[18px] lg:text-lg w-full lg:w-[65%] z-10">
            At Brandpro, we don’t just produce exhibition stands or print
            branding materials. We create platforms for businesses to connect,
            communicate, compete, and grow. From concept to construction. From
            printing to presentation. From local markets to international
            exhibitions — Brandpro brings your brand to life.
          </span>

          <div className="absolute top-0 left-0 bg-black/70 w-full h-full rounded-xl"></div>
        </div>
      </div>
    </div>
  );
};
