"use client";

import React, { useRef, useState } from "react";

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "glass";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  variant = "primary",
  size = "md",
  className = "",
  children,
  onClick,
  ...rest
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = buttonRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setOffset({
      x: ((relX - centerX) / centerX) * 6,
      y: ((relY - centerY) / centerY) * 4,
    });
    setGlow({
      x: (relX / rect.width) * 100,
      y: (relY / rect.height) * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
    setGlow((prev) => ({ ...prev, active: false }));
  };

  const sizeClasses =
    size === "sm"
      ? "px-4 py-2 text-xs"
      : size === "lg"
        ? "px-7 py-3.5 text-sm"
        : "px-5 py-2.5 text-sm";

  const variantClasses =
    variant === "primary"
      ? "bg-[#00E5D1] text-[#070709] font-semibold border border-[#00C4B4]/60 dark:border-[#5CFFF0]/60 shadow-[0_6px_24px_rgba(0,196,178,0.28)] dark:shadow-[0_0_28px_rgba(0,229,209,0.34)] hover:shadow-[0_8px_32px_rgba(0,196,178,0.42)] dark:hover:shadow-[0_0_42px_rgba(0,229,209,0.52)] hover:bg-[#1AF0DD] dark:hover:bg-[#26F7E5]"
      : variant === "outline"
        ? "bg-white/80 dark:bg-[#111116]/60 text-[#0B1215] dark:text-white font-medium border border-[#008A7E]/65 dark:border-[#00E5D1]/65 hover:bg-[#00E5D1] hover:text-[#070709] hover:border-[#00E5D1] hover:shadow-[0_0_28px_rgba(0,229,209,0.36)]"
        : "bg-white/85 dark:bg-[#111116]/75 text-[#0B1215] dark:text-[#F4F4F6] font-medium border border-[#D3E0E2] dark:border-[#22222C] hover:border-[#008A7E]/65 dark:hover:border-[#00E5D1]/55 hover:bg-[#ECF4F4] dark:hover:bg-[#171720]";

  return (
    <button
      ref={buttonRef}
      type={rest.type ?? "button"}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
      className={`relative inline-flex items-center justify-center gap-2 rounded-full whitespace-nowrap shrink-0 overflow-hidden cursor-pointer transition-[transform,background-color,border-color,color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] ${sizeClasses} ${variantClasses} ${className}`}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: glow.active ? 1 : 0,
          background:
            variant === "primary"
              ? `radial-gradient(120px circle at ${glow.x}% ${glow.y}%, rgba(255,255,255,0.42), transparent 70%)`
              : `radial-gradient(130px circle at ${glow.x}% ${glow.y}%, rgba(0,229,209,0.3), transparent 70%)`,
        }}
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
};
