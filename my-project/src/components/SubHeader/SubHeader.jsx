import React from "react";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import SearchLocation from "./SearchLoaction/SearchLocation";
import DateSelector from "./DateSelector/DateSelector";
import GuestSelector from "./GuestSelector/GuestSelector";
import ServiceSelector from "./ServiceSelector/ServiceSelector";

export default function SubHeader({ activeTab,searchData,updateSearch}) {
  return (
    <>
      <div className="w-full flex justify-center mt-6">
        <div className="hidden md:flex items-center justify-center max-sm gap-10 px-14 py-6 border border-gray-300 rounded-full shadow-sm hover:shadow-md transition-all cursor-pointer ">
          {activeTab == "home" && (
            <>
              <SearchLocation 
              
              paragraph={searchData.location}
              setParagraph={(value)=>updateSearch("location",value)}
                
              />

                 <DateSelector
        paragraph={searchData.date}
        setParagraph={(value) => updateSearch("date", value)}
      />

      <GuestSelector
        paragraph={searchData.guests}
        setParagraph={(value) => updateSearch("guests", value)}
      />

         <ServiceSelector
        paragraph={searchData.service}
        setParagraph={(value) => updateSearch("service", value)}
      />
            
              

                
      

      </> 
          )}

          {activeTab == "services" && (
            <>
              <SearchLocation paragraph="Search by city or landmark" />
              <GuestSelector />
              <DateSelector />
              
            </>
          )}

          {activeTab == "experience" && (
            <>
              <SearchLocation paragraph={"Search destinations"} />

              <DateSelector />
             
              <ServiceSelector paragraph={"Add services"} />
            </>
          )}

          <div className="flex items-center justify-center bg-rose-500 p-2 rounded-full text-white">
            <SearchRoundedIcon />
          </div>
        </div>
      </div>
    </>
  );
}
