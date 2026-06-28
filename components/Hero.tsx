import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";
import FloatingLogos from "./ui/FloatingLogos";
import { FaDownload } from "react-icons/fa6";
import MagicButton from "./MagicButton";

const Hero = () => {
  return (
    <div id="home" className="pb-20 pt-40 overflow-hidden">
      {/**
       * UI: Spotlights
       */}
      <div>
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="white"
        />
        <Spotlight
          className="h-[120vh] w-[120vw] top-20 left-full"
          fill="purple"
        />
        <Spotlight className="left-80 top-28 h-[80vh] w-[50vw]" fill="blue" />
      </div>

      {/**
       * UI: Grid Background
       */}
      <div
        className="h-screen w-full dark:bg-black-100 bg-white dark:bg-grid-white/[0.03] bg-grid-black-100/[0.2]
       absolute top-0 left-0 flex items-center justify-center"
      >
        <div
          className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black-100
         bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"
        />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-0 items-center relative my-10 z-10 w-full max-w-6xl mx-auto px-5 pointer-events-none">
        <div className="flex flex-col items-center lg:items-start justify-center text-center lg:text-left pointer-events-auto lg:pr-8 order-2 lg:order-1">
          <p className="uppercase tracking-widest text-xs text-purple-300 mb-4 font-semibold">
            Building The Future Of Cloud Native
          </p>
          <TextGenerateEffect
            words="Building Scalable Infrastructure & Modern DevOps Solutions."
            className="text-[40px] md:text-5xl lg:text-5xl leading-tight"
          />
          <p className="md:tracking-wider my-4 text-sm md:text-lg lg:text-xl text-gray-300">
            Hi! I'm Gehad, a DevOps Engineer.
          </p>
          <a href="/Gehad_Gamal_CV.pdf" target="_blank" rel="noopener noreferrer" className="mt-2  inline-block">
            <MagicButton
              title="Download Resume"
              icon={<FaDownload />}
              position="right"
            />
          </a>
        </div>
        {/* الجزء الخاص بالصورة واللوجوهات */}
       {/* التعديل الأول: غيرنا lg:mt-0 لـ lg:-mt-20 عشان نسحب البلوك كله لفوق في الديسكتوب */}
        <div className="flex justify-center lg:justify-end items-center order-1 lg:order-2 w-full relative min-h-[320px] md:min-h-[450px] -mt-6 lg:-mt-28 lg:mr-0 lg:translate-x-0">

          {/* التعديل التاني: ضفنا lg:translate-x-0 عشان تريكة الموبايل بتاعتك ماتأثرش على الديسكتوب */}
          <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none scale-[0.65] sm:scale-75 md:scale-90 lg:scale-100 -translate-x-8 lg:translate-x-0">
            <FloatingLogos />
          </div>
          {/* شيلنا أي margins أو translates من هنا عشان تتسنتر طبيعي */}
          <div className="relative z-10 pointer-events-auto w-48 h-48 md:w-64 md:h-64 lg:mr-12">
            <div className="absolute -inset-2 bg-gradient-to-r from-purple-600 to-fuchsia-600 rounded-full blur-lg opacity-75 animate-pulse"></div>
            <img
              src="/logo.png"
              alt="Gehad - DevOps Engineer"
              className="relative w-full h-full rounded-full object-cover border-2 border-white/20 shadow-[0_0_40px] shadow-[#CBACF9]/40"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;