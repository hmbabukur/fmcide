import React from "react";
import ServiceGrid from "./ServiceGrid";
import CourtOfTheArm from '../../assets/CourtOfTheArm.jpg';
import { FaInstagram, FaTwitter, FaFacebook, FaYoutube } from 'react-icons/fa';

interface HeroSectionProp{
    onEngageUsClick: () => void;
}
function HeroSection({onEngageUsClick}: HeroSectionProp) {
    return (
        <main className="w-full px-6 py-12">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-800 text-center mb-10 tracking-wide">
                Welcome to Self-Service Portal of the Federal <br /> Ministry of Communication.
            </h2>
            <div className="font-bold text-xl mb-6 text-gray-500 md:pl-80">
                Quick Links
            </div>

            <ServiceGrid onClick={onEngageUsClick}/>

            <section className="w-full">
                <div className="flex flex-col mt-16 pl-12 md:pl-32 mx-auto">
                    <div className="flex items-center justify-start py-4">
                        <img src={CourtOfTheArm} alt="Logo" className="size-14 mr-3 rounded-full border-black border-4" />
                        <h1 className="text-xs font-bold text-gray-800">
                            FEDERAL MINISTRY OF <br />
                            COMMUNICATIONS, INNOVATION <br /> & DIGITAL ECONOMY
                        </h1>
                    </div>
                    <div className="flex gap-4 mt-3 text-green-800">
                        <FaInstagram className="size-8" />
                        <FaTwitter className="size-8" />
                        <FaFacebook className="size-8" />
                        <FaYoutube className="size-8" />
                    </div>
                </div>
            </section>

        </main>
    );
}

export default HeroSection;
