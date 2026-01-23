import React, { type ButtonHTMLAttributes, memo } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  isLoading,
  disabled,
  ...props
}) => {
  return (
    <button
      className={`w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition 
                  disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? "Loading..." : children}
    </button>
  );
};

export default memo(Button);
