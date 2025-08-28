import React from "react";
import { FaArrowRight } from 'react-icons/fa';

interface ButtonProps {
    text: string;
    onClick?: React.MouseEventHandler<HTMLButtonElement> | undefined;
    variant?: "primary" | "secondary";
    isLast?: boolean | undefined;
    className?: string;
}

function Button({ text, onClick, variant = "primary", isLast, className }: ButtonProps) {
  const baseStyle = "px-6 py-3 rounded-3xl font-medium transition flex items-center gap-2 justify-center";
  const variants = {
    primary: `${baseStyle} bg-green-800 hover:bg-green-700 text-white`,
    secondary: `${baseStyle} bg-green-900 hover:bg-green-700 text-white`,
  };

  return (
    <button className={variants[variant]} onClick={onClick}>
      <span>{text}</span>
      {isLast &&<FaArrowRight className="bg-white rounded-full text-green-800 size-4 ml-2" />}
    </button>
  );
}

export default Button; 