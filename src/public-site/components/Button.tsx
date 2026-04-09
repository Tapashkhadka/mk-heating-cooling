import React from "react";

export const Button = ({
  children,
  variant = "primary",
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline";
}) => {
  const variants = {
    primary: "bg-brand-red text-white hover:bg-brand-red/90 shadow-lg shadow-brand-red/20",
    secondary: "bg-brand-blue text-white hover:bg-brand-blue/90 shadow-lg shadow-brand-blue/20",
    outline: "border-2 border-ink/10 hover:border-ink/30 text-ink",
  };
  return (
    <button
      className={`px-8 py-4 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
