import React from 'react';
import { FaChevronLeft, FaInfoCircle } from 'react-icons/fa';
import ListItem from '../userInterface/ListItem';
import { engageUsForms } from '../../data/listItemsData';

interface EngageUsContentProp{
    onGoBack: () => void;
}
function EngageUsContent({ onGoBack }: EngageUsContentProp) {
    return (
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
            <div className="bg-white rounded-xl border-2">
                <div className="flex items-center gap-4 p-3 border-b-2">
                    <FaChevronLeft onClick={onGoBack} className="text-gray-400 size-6 border rounded cursor-pointer" />
                    <h2 className="text-lg font-bold text-gray-800">Engage Us</h2>
                    <FaInfoCircle className="text-gray-400 size-6 cursor-pointer" />
                </div>
                <div className='p-3'>
                    <p className='text-gray-500'>Click on any of the links to send a request to join the MDA</p>
                    <ul className="flex flex-col gap-2 p-4 max-w-2xl md:ml-12">
                        {engageUsForms.map((item, index) => (
                            <ListItem key={index} text={item.text} href={item.href} />
                        ))}
                    </ul>
                    <div className="bg-green-100 border-2 border-green-300 rounded-lg p-4 mt-5 text-sm text-green-800">
                        <p className='text-black font-semibold'>The forms have been published by the Federal Ministry of Communications, Innovation & Digital Economy.
                            Details are stored for the exclusive use of the Ministry of blah blah and by submitting the form you
                            consent to storing your details with the Federal Ministry of Communications, Innovation & Digital Economy.</p>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default EngageUsContent;