import React from "react";
import logo from "../../assets/logo/long-logo.png";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import LanguageIcon from "@mui/icons-material/Language";
import serviceIcon from "../../assets/logo/service.png";
import homeIcon from "../../assets/logo/home.png";
import experienceIcon from "../../assets/logo/experience.png";


export default function Header({setActiveTab,activeTab,updateSearch}) {

  return (
    <>
    <div className="flex justify-between items-center px-6 md:px-12 py-4 sticky top-0 bg-white z-\[1000\] ">
      
      {/* Logo */}
      <img src={logo} alt="logo" className="h-8 cursor-pointer" />

      {/* Center Menu */}
      <div className="hidden md:flex items-center gap-8">
        
        <section onClick={()=>setActiveTab("home")} className={`flex flex-row items-center cursor-pointer group ${
        activeTab==="home" ? "border-b-2 border-black":""}`} >
          <img src={homeIcon} alt="home" className="h-20" />
          <p className="text-sm ">Home</p>
        </section>

        <section onClick={()=>setActiveTab("services")} className={`flex flex-row items-center cursor-pointer group ${
        activeTab==="service" ? "border-b-2 border-black":""}`} >
          <img src={serviceIcon} alt="services" className="h-12" />
          <p className="text-sm">Services</p>
        </section>

        <section onClick={()=>setActiveTab("experience")} className={`flex flex-row items-center cursor-pointer group ${
        activeTab==="experience" ? "border-b-2 border-black":""}`} >
          <img src={experienceIcon} alt="experience" className="h-12" />
          <p className="text-sm ">Experience</p>
        </section>

      </div>

      {/* Right Section */}
      <div className="flex justify-end items-center gap-3">
        
        <div className="hidden md:block px-4 py-2 font-semibold rounded-full cursor-pointer text-sm hover:bg-gray-100 transition">
          Airbnb your home
        </div>

        <div className="px-3 py-2 rounded-full hover:bg-gray-100 cursor-pointer">
          <LanguageIcon sx={{ fontSize: "1.3rem" }} />
        </div>

        {/* Profile Menu */}
        <div className="flex items-center gap-2 border border-gray-300 px-3 py-2 rounded-full hover:shadow-md cursor-pointer transition">
          <SearchRoundedIcon />
          <div className="w-7 h-7 bg-gray-400 rounded-full"></div>
        </div>

      </div>
    </div>

   
    </>

  );
}