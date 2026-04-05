import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DatesCalendar from "./DatesCalender";

function DateSelector() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      {/* Button */}
      <div
        className=" px-4 py-3 cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        Add dates
      </div>

      {/* Animated Calendar */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="absolute top-10   rounded-3xl p-4 z-50"
          >
            
            <DatesCalendar />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default DateSelector;