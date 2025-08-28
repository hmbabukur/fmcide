import React, { useState } from "react";
import Card from '../userInterface/Card';
import { services } from "../../data/servicesData";
import Modal from "../userInterface/Modal";
import ValidateDocumentForm from "../userInterface/ValidateDocumentForm";

interface ServiceGridProp{
    onClick: () => void;
}
function ServiceGrid({ onClick }: ServiceGridProp) { 
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    return (
        <>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {services.map((service, index) => {
                const isLast = index === services.length - 1;
                
                const getOnClickHandler = () => {
                    if (service.title === "Validate E-Signed Document") {
                        return () => setIsModalOpen(true);
                    } else if (service.title === "Engage Us") {
                        return onClick;
                    } else {
                        return undefined; 
                    }
                };

                
                return (
                    <Card
                        key={index}
                        {...service}
                        isLast={isLast}
                        onClick={getOnClickHandler()} 
                    />
                );
            })}
        </div>
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
            <ValidateDocumentForm onClose={() => setIsModalOpen(false)} />
        </Modal>
        </>
    );
}

export default ServiceGrid;