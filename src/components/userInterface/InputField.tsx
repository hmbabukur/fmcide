import React from "react";

interface InputFieldProps{
  placeholder: string;
  className: string;
}

function InputField({ placeholder, className = "" }:InputFieldProps) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      className={`border border-gray-300 rounded-lg px-2 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-green-500 ${className}`}
    />
  );
}

export default InputField;
