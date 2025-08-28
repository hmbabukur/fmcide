import React from "react";
import InputField from "./InputField";
import Button from "./Button";

interface CardProps {
  image: string;
  title: string;
  description: string;
  placeholder?: string;
  buttonText?: string;
  label?: string;
  isLast?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement> | undefined;
}
function Card({ image, title, description, placeholder, buttonText, label, isLast, onClick }: CardProps) {
  return (
    <div  className="bg-white rounded-xl shadow-md p-2 flex flex-col items-center w-full hover:cursor-pointer sm:w-[300px]">
      <img src={image} alt={title} className="w-full h-40 object-cover rounded-t-xl mb-3" />
      <h2 className="text-lg text-left w-full font-semibold text-gray-800 mb-1">{title}</h2>
      <p className="text-sm text-left w-full text-gray-600 mb-3">{description}</p>
      <label htmlFor="name" className="text-left w-full font-semibold mb-2">{label}</label>
      {(placeholder || buttonText) && (
         <div className="flex w-full items-center gap-2">
          {placeholder && (
            <InputField placeholder={placeholder} className="flex-1 w-0" />
          )}
          {buttonText && (
            <Button text={buttonText} onClick={onClick} className="flex-shrink-0" isLast={isLast}  />
          )}
        </div>

      )}
    </div>
  );
}

export default Card;
