import Corporate from '../assets/Corporate.jpg';

export interface ServiceItem{
    image: string;
    title: string;
    description: string;
    placeholder?: string;
    buttonText: string;
    label?: string;
}
export const services: ServiceItem[] = [
        {
            image: Corporate,
            title: "Track Ticket",
            description: "Easily track the status of your ticket with just a few clicks.",
            placeholder: "Enter Ticket ID",
            buttonText: "Track Ticket",
        },
        {
            image: Corporate,
            title: "Validate E-Signed Document",
            description: "Confirm the authenticity of documents signed by the using Gov E-Sign",
            label: "Document ID",
            placeholder: "Enter Document ID",
            buttonText: "Verify",
        },
        {
            image: Corporate,
            title: "Validate Staff",
            description: "Is anyone claiming to be a 1gov staff member? Confirm the authenticity of our staff by validating their credentials.",
            label: "Staff ID",
            placeholder: "Enter Staff ID",
            buttonText: "Verify",
        },
        {
            image: Corporate,
            title: "Validate Certificate",
            description: "Ensure certificates by entering the reference name.",
            placeholder: "Enter Ref. no",
            buttonText: "Validate",
        },
        {
            image: Corporate,
            title: "Make Payment",
            description: "Securely make payments for your required services.",
            label: "Invoice Number / RRR Number",
            placeholder: "Enter Invoice No.",
            buttonText: "Verify",
        },
        {
            image: Corporate,
            title: "Engage Us",
            description: "Fill out various forms grouped by workflow for a seamless interaction.",
            buttonText: "Tell Us",
        },
        
    ];
