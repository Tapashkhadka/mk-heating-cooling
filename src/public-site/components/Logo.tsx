import { useState } from "react";

export const Logo = ({ className = "" }: { className?: string }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {imageError ? (
        <div className="flex items-center gap-2 font-display font-black text-2xl tracking-tighter">
          <span className="text-brand-red">MK</span>
          <span className="text-brand-blue">HVAC</span>
        </div>
      ) : (
        <img
          src="/logo.png"
          alt="MK Heating & Cooling"
          className="h-12 md:h-14 w-auto object-contain"
          onError={() => setImageError(true)}
        />
      )}
    </div>
  );
};
