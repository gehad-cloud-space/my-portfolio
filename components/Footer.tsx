import React from "react";
import { FaLocationArrow } from "react-icons/fa6";
import { socialMedia } from "@/data";
import MagicButton from "./MagicButton";

interface FooterProps {
  title?: React.ReactNode;
  description?: string;
}

const Footer = ({ title, description }: FooterProps) => {
  return (
    // قللنا البادينج الأساسي بتاع الفوتر من فوق وتحت سنة
    <footer className="w-full pt-16 pb-6 relative overflow-hidden" id="contact">
      <div className="w-full absolute left-0 -bottom-72 min-h-96 z-0">
        <img
          src="/footer-grid.svg"
          alt="grid"
          className="w-full h-full opacity-50"
        />
      </div>

      <div className="flex flex-col items-center px-5 relative z-10">

        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center text-white max-w-4xl">
          {title || (
            <>
              Ready to scale <span className="text-purple">your</span> infrastructure and automate workflows?
            </>
          )}
        </h1>

        {/* التعديل الأول: لمينا المسافة اللي فوق واللي تحت البراجراف في الديسكتوب */}
        {/* التعديل هنا: ضفنا md:mb-3 عشان نقلل المسافة بين الكلام والزرار في الديسكتوب */}
        <p className="text-white-200 mt-5 md:mt-6 mb-6 md:mb-0 text-center text-sm md:text-base max-w-2xl">
          {description || "Reach out to me today and let's build resilient, secure, and highly available systems together."}
        </p>

        <a href="mailto:contact@gehadgkamel.cloud" className="z-50">
          <MagicButton
            title="Let's get in touch"
            icon={<FaLocationArrow />}
            position="right"
          />
        </a>

        {/* التعديل التاني: قربنا الأيقونات للزرار شوية */}
        <div className="flex items-center gap-6 mt-8 z-50">
          {socialMedia.map((info) => (
            <a key={info.id} href={info.link} target="_blank" rel="noreferrer">
              <div className="w-12 h-12 cursor-pointer flex justify-center items-center backdrop-filter backdrop-blur-lg saturate-180 bg-opacity-75 bg-black-200 rounded-lg border border-black-300 hover:border-purple/50 transition-all">
                <img src={info.img} alt="icons" width={24} height={24} />
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* التعديل التالت (بتاع الأسهم): قللنا md:mt-20 لـ md:mt-8 عشان نلم الكوبي رايت لفوق */}
      <div className="flex mt-12 md:mt-8 flex-col items-center justify-center relative pb-2 w-full z-50 px-5">
        <p className="text-xs sm:text-sm md:text-base font-light md:font-normal text-white-200 text-center">
          Copyright © 2026 Built with 💜 by gehadgkamel
        </p>
      </div>
    </footer>
  );
};

export default Footer;