import React from "react";

export const Management_ReviewPage = () => {
  return (
    <div className="p-5 md:p-20 lg:p-5 flex flex-col lg:flex-row items-start w-full bg-black">
      <div className="w-full lg:w-[45%]">
        <img
          src="/imgs/home/management_image.webp"
          alt=""
          className="md:mx-auto"
        />
      </div>
      <div className="flex flex-col gap-6 w-full lg:w-[60%] text-[17px] md:text-[20px] xl:text-[22px] text-white mt-10 lg:mt-0 xl:my-auto">
        <h1 className="text-[27px] lg:text-[44px] lg:w-[650px] text-white font-bold xl:w-full">
          Our African Reach
        </h1>

        <p>
          We believe that great brands deserve to be seen, experienced, and remembered, regardless of geographical boundaries.
        </p>

        <p>
          Our presence across West and East Africa reflects our ambition to become a trusted exhibition and branding partner for businesses expanding into new markets and organisations seeking dependable execution of their events and promotional activities.
        </p>

        <p>
         By combining regional market understanding with international service standards, we help clients navigate exhibition requirements, maintain brand consistency, and deliver impactful experiences across different locations.
        </p>
      </div>
    </div>
  );
};
