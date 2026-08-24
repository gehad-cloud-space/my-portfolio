"use client";

import React from "react";
import { transformDriveLink } from "../lib/utils";

const MagicButton = ({
  title,
  icon,
  position,
  handleClick,
  otherClasses,
  href,
}: {
  title: string;
  icon: React.ReactNode;
  position: string;
  handleClick?: () => void;
  otherClasses?: string;
  href?: string;
}) => {
  

  const onClick = (e: React.MouseEvent) => {
    if (handleClick) {
      handleClick();
      return;
    }

    if (href) {
      const url = transformDriveLink(href);
      if (typeof window !== "undefined") {
        window.open(url, "_blank", "noopener,noreferrer");
      }
    }
  };

  const [hovered, setHovered] = React.useState(false);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick((e as unknown) as React.MouseEvent);
    }
  };

  return (
    <>
      <button
        className="relative inline-flex h-12 w-full md:w-60 md:mt-10 overflow-hidden rounded-lg p-[1px] focus:outline-none"
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        onKeyDown={onKeyDown}
        aria-label={title}
      >
      <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />

      <span
        className={`inline-flex h-full w-full cursor-pointer items-center justify-center rounded-lg
             bg-slate-950 px-7 text-sm font-medium text-white backdrop-blur-3xl gap-2 ${otherClasses}`}
      >
        {position === "left" && icon}
        {title}
        {position === "right" && icon}
      </span>
    </button>

      {hovered && href && (
        <div className="fixed left-0 right-0 bottom-6 flex justify-center z-50 pointer-events-none">
          <div className="max-w-3xl px-4 py-2 rounded bg-black/85 text-white text-sm truncate">
            {transformDriveLink(href)}
          </div>
        </div>
      )}
    </>
  );
};

export default MagicButton;
