import React from "react";

export const BringingBrandPage = () => {
  return (
    <div className="p-5 md:p-20 lg:p-5">
      <div className="flex flex-col lg:flex-row gap-10 items-center w-full mb-20">
        <div className="w-full lg:w-[35%] flex flex-col lg:flex-row items-center h-full">
          <div className="flex flex-col gap-3 items-center w-[50%]">
            <span className="text-[40px] font-bold text-[rgb(199,78,69)]">
              10000+
            </span>
            <span className="text-[19px] font-bold">Projects</span>
          </div>

          <div className="w-[50%] flex flex-col items-center border-0 lg:border-[#66666646] lg:border-l-[1px]">
            <div className="flex flex-col items-center gap-1 border-b-none lg:border-[#66666646] lg:border-b-[1px] w-full py-5">
              <span className="text-[40px] font-bold text-[#c74e45]">
                5000+
              </span>
              <span className="text-[19px] font-bold">Projects</span>
            </div>
            <div className="flex flex-col items-center gap-1 py-5">
              <span className="text-[40px] font-bold text-[#c74e45]">8+</span>
              <span className="text-[19px] font-bold">Projects</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-7 w-full lg:w-[60%]">
          <h1 className="text-[27px] lg:text-[44px] lg:w-[650px] text-black font-bold xl:w-full">
            Bringing Brands to Life. Creating Experiences That Connect.
          </h1>
          <p className="text-lg">
            Brandpro Exhibition Event Company Limited is a dynamic exhibition,
            event infrastructure, printing, and brand activation company
            committed to transforming ideas into exceptional brand experiences.
          </p>
          <p className="text-lg">
            We specialise in the design, production, installation, and
            management of exhibition stands, custom-built booths, shell scheme
            structures, event branding, large-format printing, and a wide range
            of corporate display solutions. From international trade fairs and
            business exhibitions to conferences, product launches, corporate
            events, and promotional campaigns, we provide the expertise,
            creativity, and technical capacity to help businesses stand out and
            make lasting impressions.
          </p>
          <p className="text-lg">
            With our presence in West Africa and East Africa, we are
            strategically positioned to serve businesses, exhibition organisers,
            corporate institutions, and international exhibitors seeking
            reliable, professional, and seamless exhibition and branding
            solutions across African markets.
          </p>

          {/* what we do */}
          <h1 className="text-[27px] lg:text-[44px] lg:w-[650px] text-black font-bold xl:w-full">
            What We Do
          </h1>
          <p className="text-lg">
            At Brandpro, we bring together creativity, technical expertise, and
            production excellence to deliver comprehensive solutions across the
            exhibition and branding industry.
          </p>
          <p className="text-lg">Our core services include:</p>
          <ul className="list-disc list-inside text-lg">
            <li>Exhibition Stand Design & Construction: Custom exhibition stands, modular booths, shell scheme structures, and bespoke exhibition environments.</li>
            <li>Exhibition & Trade Fair Infrastructure: Shell scheme rental, booth installation, fabrication, branding, and on-site technical support.</li>
            <li>Event Branding & Production: Stage backdrops, promotional displays, branded environments, directional signage, flags, gazebos, roll-up banners, and corporate event materials.</li>
            <li>Large-Format Printing: High-quality banners, stickers, billboards, signage, backdrops, wall graphics, and promotional displays.</li>
            <li>Corporate Printing & Branding: Business stationery, promotional merchandise, customised gift items, branded corporate souvenirs, and specialised printing.</li>
            <li>Brand Activation & Promotional Displays: Innovative physical brand experiences designed to attract attention, engage audiences, and strengthen brand visibility.</li>
          </ul>

          {/* why brandpro */}
          <h1 className="text-[27px] lg:text-[44px] lg:w-[650px] text-black font-bold xl:w-full">
           Why Brandpro?
          </h1>
          <p className="text-lg">
            We understand that an exhibition stand is more than a structure, a banner is more than printed material, and an event is more than a gathering. Each is an opportunity to communicate value, establish relationships, and create meaningful brand impressions.
          </p>
          <p className="text-lg">Our approach is built around five fundamental commitments:</p>
          <ul className="list-disc list-inside text-lg">
            <li>Quality: Delivering excellent workmanship and professional finishing.</li>
            <li>Creativity: Developing innovative solutions that make brands stand out.</li>
            <li>Responsibility: Taking ownership of every project from concept to completion.</li>
            <li>Timely Delivery: Respecting project schedules and event deadlines.</li>
            <li>Relationships: Building lasting partnerships through trust, transparency, and dependable service.</li>
          </ul>
        </div>
      </div>

      <div className="relative w-full flex flex-col lg:flex-row items-center gap-5">
        <div className="w-full lg:w-[35%] h-[370px] rounded-3xl overflow-hidden">
          <img
            src="/imgs/new-images/BP-team.jpg"
            alt=""
            className="w-full h-full rounded-3xl transition-transform duration-500 hover:scale-110 object-cover"
          />
        </div>

        <div className="w-full lg:w-[65%] h-[370px] rounded-3xl overflow-hidden">
          <img
            src="/imgs/new-images/booth-01.jpg"
            alt=""
            className="w-full h-full rounded-3xl transition-transform duration-500 hover:scale-110 object-cover"
          />
        </div>

        <div className="absolute top-[320px] lg:top-[120px] lg:left-[465px] xl:left-[600px] flex items-center justify-center">
          <span className="absolute w-24 h-24 rounded-s-2xl rounded-tr-2xl bg-white opacity-30 animate-ripple"></span>
          <img
            src="/imgs/home/play-circle.svg"
            alt=""
            className=" bg-white p-3 rounded-s-2xl rounded-tr-2xl z-10"
          />
        </div>
      </div>
    </div>
  );
};
