"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className,
}: {
  items: {
    quote: string;
    name: string;
    title: string;
    link: string;
  }[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const scrollerRef = React.useRef<HTMLUListElement>(null);

  useEffect(() => {
    addAnimation();
  }, []);
  const [start, setStart] = useState(false);
  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);

      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        if (scrollerRef.current) {
          scrollerRef.current.appendChild(duplicatedItem);
        }
      });

      getDirection();
      getSpeed();
      setStart(true);
    }
  }
  const getDirection = () => {
    if (containerRef.current) {
      if (direction === "left") {
        containerRef.current.style.setProperty(
          "--animation-direction",
          "forwards"
        );
      } else {
        containerRef.current.style.setProperty(
          "--animation-direction",
          "reverse"
        );
      }
    }
  };
  const getSpeed = () => {
    if (containerRef.current) {
      if (speed === "fast") {
        containerRef.current.style.setProperty("--animation-duration", "20s");
      } else if (speed === "normal") {
        containerRef.current.style.setProperty("--animation-duration", "40s");
      } else {
        containerRef.current.style.setProperty("--animation-duration", "80s");
      }
    }
  };
  return (
    <div
      ref={containerRef}
      className={cn(
        // max-w-7xl to w-screen
        "scroller relative z-20 w-screen overflow-hidden  [mask-image:linear-gradient(to_right,transparent,90deg, #000319 0%, #0c0e23 100%transparent)]",
        className
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          // change gap-16
          " flex min-w-full shrink-0 gap-16 py-4 w-max flex-nowrap",
          start && "animate-scroll ",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
        {items.map((item, idx) => (
          <li
          className="relative rounded-3xl border border-b-0 flex-shrink-0 border-white/[0.1] px-6 py-8 hover:bg-white/[0.02] transition-colors cursor-pointer"
          // التعديل هنا: خلينا العرض والطول متقاربين عشان يبقى أقرب للمربع
          style={{
            background: "rgb(4,7,29)",
            backgroundColor: "linear-gradient(90deg, #000319 0%, #0c0e23 100%)",
            width: "300px",
            height: "320px", 
          }}
          key={item.name}
        >
          {/* ضفنا لينك بيغطي الكارت كله */}
          <a href={item.link} className="flex flex-col justify-between h-full w-full">
            <blockquote className="flex flex-col justify-between h-full">
              <div
                aria-hidden="true"
                className="user-select-none -z-1 pointer-events-none absolute -left-0.5 -top-0.5 h-[calc(100%_+_4px)] w-[calc(100%_+_4px)]"
              ></div>
              
              {/* النص بتاع المقال */}
              <span className="relative z-20 text-sm leading-[1.6] text-gray-100 font-normal line-clamp-5">
                "{item.quote}"
              </span>
              
              {/* عنوان المقال والتصنيف (شيلنا الصورة المكسورة) */}
              <div className="relative z-20 mt-6 flex flex-row items-center">
                <span className="flex flex-col gap-1">
                  <span className="text-base leading-[1.6] text-white font-bold">
                    {item.name}
                  </span>
                  <span className="text-xs leading-[1.6] text-purple font-normal">
                    {item.title}
                  </span>
                </span>
              </div>
            </blockquote>
          </a>
        </li>
        ))}
      </ul>
    </div>
  );
};
