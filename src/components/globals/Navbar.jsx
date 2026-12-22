import { Link, NavLink } from "react-router-dom";
import { middleMenuData, rightMenuData } from "../../utils/data";
import { FaGlobeAfrica } from "react-icons/fa";
import { Appbutton } from "../globals/Appbutton";
import { TiArrowSortedDown } from "react-icons/ti";

import { useEffect, useState } from "react";
import { MdMenu, MdClose } from "react-icons/md";

// Navbar component
export const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [submenuOpenIndex, setSubmenuOpenIndex] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDropdown = (key) => {
    setDropdownOpen((prev) => (prev === key ? null : key));
  };

  const closeMobileMenu = () => {
    setDropdownOpen(null);
    setSubmenuOpenIndex(null);
  };

  useEffect(() => {
    const handleClick = (e) => {
      if (
        !e.target.closest(".dropdown-trigger") &&
        !e.target.closest(".dropdown-content")
      ) {
        setDropdownOpen(null);
        setSubmenuOpenIndex(null);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div
      className={`fixed top-0 left-0 z-50 w-full flex items-center justify-between py-5 px-3 lg:6 transition-colors duration-300 ${
        scrolled ? "bg-black text-white" : "bg-transparent text-white"
      }`}
    >
      {/* logo */}
      <div className=" w-[20%] md:w-[10%]">
        <img
          src="/imgs/new-images/BP_white_logo.png"
          alt=""
          className="w-[100px]"
        />
      </div>

      {/* Middle Menu */}
      <div className="hidden w-[58%] lg:flex items-center justify-end pr-5 gap-4 ">
        {middleMenuData.map((item, index) => (
          <div key={index} className="">
            {item?.children ? (
              <div
                className="relative uppercase dropdown-trigger"
                onClick={() => toggleDropdown("menu")}
              >
                <div className="flex items-center gap-2 cursor-pointer header-menu-link">
                  <span className="">{item?.title}</span>
                  <TiArrowSortedDown className="" />
                </div>

                <div
                  className={
                    dropdownOpen && dropdownOpen === "menu"
                      ? "absolute bg-white shadow-2xl py-3 px-2 rounded-md text-black flex flex-col gap-1 top-[30px] -left-20 z-10 dropdown-content"
                      : "hidden"
                  }
                >
                  {item?.children?.map((childItem, childIndex) => (
                    <Link
                      key={childIndex}
                      to={childItem?.url}
                      className="flex flex-col text-[12px]"
                    >
                      {childItem?.title}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink
                end
                className={({ isActive }) =>
                  `flex uppercase header-menu-link ${isActive ? "text-[#da4141]" : ""}`
                }
                to={item?.url}
              >
                {item?.title}
              </NavLink>
            )}
          </div>
        ))}
      </div>

      {/* right-aside-menu */}
      <div className="hidden w-[25%] lg:w-[32%] lg:flex items-center justify-end gap-4">
        <div className="relative dropdown-trigger">
          <div
            className="flex items-center gap-2 cursor-pointer header-menu-link"
            onClick={() => toggleDropdown("east-africa")}
          >
            <span className="">EAST AFRICA</span>
            <TiArrowSortedDown className="" />
          </div>

          <div
            className={
              dropdownOpen && dropdownOpen === "east-africa"
                ? "absolute bg-white shadow-2xl py-3 px-2 rounded-md text-black flex flex-col gap-1 top-[30px] -left-2 z-10 dropdown-content"
                : "hidden"
            }
          >
            {rightMenuData?.map((item, i) => (
              <Link to={item?.url} key={i} className="text-[12px]">
                {item.title}
              </Link>
            ))}
          </div>
        </div>

        <Link
          to="/travel"
          className="flex gap-2 items-center uppercase header-menu-link"
        >
          <FaGlobeAfrica className="" />
          <span className="">Travel</span>
        </Link>

        <Appbutton title="BUSINESS ENQUIRY" />
      </div>

      {/* responsive header section for mobile */}
      <div
        className="text-[#ff930f] text-4xl md:text-6xl lg:hidden dropdown-trigger"
        onClick={() => toggleDropdown("menu")}
      >
        <MdMenu />
      </div>

      {/* the-white-background-hover.menu for mobile, shows menu dropdown if open */}
      <div
        className={
          dropdownOpen && dropdownOpen === "menu"
            ? "absolute top-2 md:right-4 md:mr-0 mx-auto bg-white w-[100%] md:w-[50vw] flex items-start justify-between text-black py-5 px-5 lg:hidden dropdown-content"
            : "hidden"
        }
      >
        <div className="w-[80%] flex flex-col">
          <div className="flex flex-col gap-4">
            {middleMenuData.map((item, index) => (
              <div key={index} className="">
                {item?.children ? (
                  <div
                    className="relative uppercase dropdown-trigger"
                    onClick={() =>
                      setSubmenuOpenIndex(
                        submenuOpenIndex === index ? null : index,
                      )
                    }
                  >
                    <div className="flex items-center gap-2 cursor-pointer header-menu-link">
                      <span className="">{item?.title}</span>
                      <TiArrowSortedDown className="" />
                    </div>

                    <div
                      className={
                        submenuOpenIndex === index
                          ? "absolute bg-white shadow-2xl py-3 px-2 rounded-md text-black text-2xl flex flex-col gap-2 top-[30px] left-0 z-10 dropdown-content"
                          : "hidden"
                      }
                    >
                      {item?.children?.map((childItem, childIndex) => (
                        <Link
                          key={childIndex}
                          to={childItem?.url}
                          onClick={closeMobileMenu}
                          className="flex flex-col text-[14px]"
                        >
                          {childItem?.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <NavLink
                    end
                    className={({ isActive }) =>
                      `flex uppercase header-menu-link ${isActive ? "text-[#da4141]" : ""}`
                    }
                    to={item?.url}
                    onClick={closeMobileMenu}
                  >
                    {item?.title}
                  </NavLink>
                )}
              </div>
            ))}
          </div>

          {/* bottom: EAST AFRICA dropdown and other items (mobile) */}
          <div className="flex flex-col gap-4">
            <div className="relative dropdown-trigger">
              <div
                className="flex items-center gap-2 cursor-pointer header-menu-link mt-4"
                onClick={() =>
                  setSubmenuOpenIndex(
                    submenuOpenIndex && submenuOpenIndex === "east-africa"
                      ? null
                      : "east-africa",
                  )
                }
              >
                <span className="">EAST AFRICA</span>
                <TiArrowSortedDown className="" />
              </div>

              <div
                className={
                  submenuOpenIndex && submenuOpenIndex === "east-africa"
                    ? "absolute bg-white shadow-2xl py-3 px-2 rounded-md text-black flex flex-col gap-1 top-[55px] -left-2 z-10 dropdown-content"
                    : "hidden"
                }
              >
                {rightMenuData?.map((item, i) => (
                  <Link
                    to={item?.url}
                    key={i}
                    onClick={closeMobileMenu}
                    className="text-[12px]"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/travel"
              onClick={closeMobileMenu}
              className="flex gap-2 items-center uppercase header-menu-link"
            >
              <FaGlobeAfrica className="" />
              <span className="">Travel</span>
            </Link>

            <Appbutton title="BUSINESS ENQUIRY" />
          </div>
        </div>

        {/* mobile-menu button, toggles menu dropdown */}
        <div
          className="text-[#ff930f] text-4xl lg:hidden dropdown-trigger"
          onClick={() => toggleDropdown("menu")}
        >
          {<MdClose />}
        </div>
      </div>
    </div>
  );
};
