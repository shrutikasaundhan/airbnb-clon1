import React, { useEffect, useState, useRef } from 'react';
import nearbyLocation from './nearbyLocation';
import regions from './regions';

function SearchLocation({ paragraph, setParagraph }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectLocation = (location) => {
    setParagraph(location);
    setOpen(false);
  };

  return (
    <div className="relative border-r border-gray-300 px-4" ref={ref}>
      
      {/* Click Area */}
      <div onClick={() => setOpen(!open)} className="cursor-pointer">
        <p className="text-xs font-semibold">Where</p>
        <p className="text-sm">{paragraph}</p>
      </div>

      {/* Dropdown */}
      {open && (
        <div className="absolute left-0 top-12 bg-white shadow-xl rounded-xl p-4 w-80 max-h-80 overflow-y-auto z-50">

          <p className="font-semibold mb-2">Nearby</p>
          {nearbyLocation.map((loc, i) => (
            <div
              key={i}
              className="p-2 hover:bg-gray-100 rounded cursor-pointer"
              onClick={() => selectLocation(loc.title)}
            >
              <p className="font-medium">{loc.title}</p>
              <p className="text-sm text-gray-500">{loc.subtitle}</p>
            </div>
          ))}

          <p className="font-semibold mt-3 mb-2">Search by region</p>
          <div className="grid grid-cols-2 gap-2">
            {regions.map((region, i) => (
              <div
                key={i}
                className="p-2 border rounded-lg cursor-pointer hover:bg-gray-100"
                onClick={() => selectLocation(region.title)}
              >
                {region.title}
              </div>
            ))}
          </div>

        </div>
      )}
    </div>
  );
}

export default SearchLocation;