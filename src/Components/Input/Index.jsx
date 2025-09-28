import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
const Input = ({ type, id, name, placeholder, onChange}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  const toggleIcon = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="relative">
      <input
        className="mb-4 block w-full p-3  border border-gray-300 rounded-md text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500  "
        id={id}
        type={inputType}
        name={name}
        placeholder={placeholder}
        onChange={onChange}
      />
        {
          isPassword && (
            <div onClick={toggleIcon} className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500">
            {showPassword ? (
              <FaRegEye className="w-5 h-5" />
            ) : (
              <FaRegEyeSlash className="w-5 h-5" />
            )}
        </div>
        )
      }
    </div>
  );
};

export default Input;
