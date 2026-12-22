import React from "react";

export const ExcelBeyondPage = () => {
  return (
    <div className="p-5 md:p-20 lg:p-5 flex gap-20 lg:gap-40 flex-col lg:flex-row items-center w-full">
      <div className="w-full lg:w-[35%] bg-[#e1341c] lg:ml-30 h-[400px] md:h-[500px] lg:h-[600px]">
        <img
          src="/imgs/custom-exhibition-booth/IMG_3628.jpg"
          alt=""
          className="w-full h-full transition-transform lg:rotate-10 hover:rotate-0 ease-in-out duration-800 object-cover"
        />
      </div>

      <div className="flex flex-col gap-6 w-full lg:w-[60%] text-[18px] md:text-[20px] lg:text-[18px]">
        <h1 className="font-bold text-black text-2xl md:text-4xl lg:text-5xl">
          Our Services
        </h1>
        <p>
          Brandpro Exhibition Event Company Limited provides comprehensive
          exhibition, event, printing, and branding solutions, including:
        </p>

        <ul className="list-disc list-inside">
          <li>Exhibition Stand Design & Construction</li>
          <li>Shell Scheme Booth Rental & Installation</li>
          <li>Custom Exhibition Booth Fabrication</li>
          <li>Trade Fair & Event Infrastructure</li>
          <li>Event Branding & Brand Activation</li>
          <li>Large-Format Printing & Signage</li>
          <li>Corporate Printing & Promotional Materials</li>
          <li>Custom Souvenirs & Gift Branding</li>
          <li>Stage Backdrops & Display Production</li>
          <li>Advertising & Promotional Displays</li>
        </ul>

        <p>
          From concept and design to production, installation, and execution, we deliver innovative solutions that bring brands to life across West and East Africa.
        </p>
      </div>
    </div>
  );
};
