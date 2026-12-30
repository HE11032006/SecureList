"use client";
import React from "react";
import { motion } from "framer-motion";

const transition = {
  type: "spring" as const,
  mass: 0.5,
  damping: 11.5,
  stiffness: 100,
  restDelta: 0.001,
  restSpeed: 0.001,
};

export const MenuItem = ({
  setActive,
  active,
  item,
  children,
}: {
  setActive: (item: string) => void;
  active: string | null;
  item: string;
  children?: React.ReactNode;
}) => {
  return (
    <div onMouseEnter={() => setActive(item)} className="relative">
      <motion.p
        transition={{ duration: 0.2 }}
        className="cursor-pointer text-[14px] font-medium text-[#241d18] hover:text-[#000000] px-2 py-1 flex items-center gap-1 select-none"
      >
        <span>{item}</span>
        <svg
          className={`w-3.5 h-3.5 text-[#74655b] transition-transform duration-200 ${
            active === item ? "rotate-180 text-[#241d18]" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </motion.p>
      {active !== null && (
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={transition}
        >
          {active === item && (
            <div className="absolute top-[calc(100%_+_0.6rem)] left-1/2 transform -translate-x-1/2 pt-2 z-50">
              <motion.div
                transition={transition}
                layoutId="active"
                className="bg-white rounded-2xl overflow-hidden border border-[#e8e2d8] shadow-[0_16px_40px_rgba(35,28,22,0.12)]"
              >
                <motion.div layout className="w-max h-full p-2">
                  {children}
                </motion.div>
              </motion.div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export const Menu = ({
  setActive,
  children,
  className,
}: {
  setActive: (item: string | null) => void;
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <nav
      onMouseLeave={() => setActive(null)}
      className={`relative flex items-center justify-center space-x-4 px-2 py-1 ${className || ""}`}
    >
      {children}
    </nav>
  );
};

export const ProductItem = ({
  title,
  description,
  href,
  src,
}: {
  title: string;
  description: string;
  href: string;
  src: string;
}) => {
  return (
    <a href={href} className="flex space-x-3 p-2 rounded-xl hover:bg-[#faf7f2] transition-colors">
      <img
        src={src}
        width={110}
        height={60}
        alt={title}
        className="shrink-0 rounded-lg object-cover shadow-xs border border-[#e8e2d8]"
      />
      <div>
        <h4 className="text-sm font-semibold mb-0.5 text-[#241d18]">
          {title}
        </h4>
        <p className="text-[#63564d] text-xs max-w-[12rem] leading-relaxed">
          {description}
        </p>
      </div>
    </a>
  );
};

export const HoveredLink = ({
  children,
  ...rest
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
  return (
    <a
      {...rest}
      className="text-[#63564d] hover:text-[#241d18] transition-colors text-sm font-medium"
    >
      {children}
    </a>
  );
};
