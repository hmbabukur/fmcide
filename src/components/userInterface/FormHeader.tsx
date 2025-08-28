import React from 'react';
import CourtOfTheArm from '../../assets/CourtOfTheArm.jpg';

function FormHeader() {
    return (
        <div className="flex shadow-sm items-center justify-start px-10 py-4">
            <img src={CourtOfTheArm} alt="Logo" className="size-14 mr-3 rounded-full border-black border-4" />
            <h1 className="text-xs font-bold text-gray-800">
                FEDERAL MINISTRY OF <br />
                COMMUNICATIONS, INNOVATION <br /> & DIGITAL ECONOMY
            </h1>
        </div>
    );
}

export default FormHeader;