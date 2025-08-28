import React from 'react';
import Navbar from '../components/global/Navbar';
import Footer from '../components/global/Footer';
import EngageUsContent from '../components/sections/EngageUsContent';

interface EngageUsPageProp{
    onGoBack: () => void;
}
function EngageUsPage({ onGoBack }: EngageUsPageProp) {
    return (
        <>
            <Navbar />
            <main className="w-full px-6 py-12">
                <div className="flex flex-row items-center justify-center gap-2 text-gray-500 text-sm mb-8">
                    <span
                        className="cursor-pointer hover:text-gray-800 transition-colors font-bold"
                        onClick={onGoBack}
                    >
                        Home
                    </span>
                    <span>&gt;</span>
                    <span className='font-bold'>Self-Service</span>
                    <span>&gt;</span>
                    <span>Engage Us</span>
                </div>
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-800 tracking-normal">
                        Welcome to Self-Service Portal of the Federal <br /> Ministry of Communication.
                    </h1>
                </div>
                <EngageUsContent onGoBack={ onGoBack }/>
            </main>
            <Footer />
        </>
    );
}

export default EngageUsPage;