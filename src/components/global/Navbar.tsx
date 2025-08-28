import React from "react";
import CourtOfTheArm from '../../assets/CourtOfTheArm.jpg';

function Navbar() {
  return (
    <nav className="w-full bg-white shadow-[0_2px_4px_rgba(0,0,0,0.1)]">
      <div className="p-4 md:pl-32 mx-auto flex items-center justify-start">
        <img src={CourtOfTheArm} alt="Logo" className="size-14 mr-3 rounded-full border-black border-4" />
        <h1 className="text-xs font-bold text-gray-800">
          FEDERAL MINISTRY OF <br />
          COMMUNICATIONS, INNOVATION <br /> & DIGITAL ECONOMY
        </h1>
      </div>
    </nav>
  );
}

export default Navbar;
